import {  fetchPropertiesGroups, searchPropertiesByType } from "@/service/house.service";
import { IPropertyResumeDto, Property } from "@/types/property";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export const usePropertiesByType = (typeProprieteId :  string) => {
	const router = useRouter();
	const [properties, setProperties] = useState<IPropertyResumeDto[]>([]);
	const [propertiesTmp, setTmpProperties] = useState<IPropertyResumeDto[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [hasError, setHasError] = useState<boolean>(false);
	const hasFetched = useRef(false);

	// --------------------------------------------------------------

	const goBack = () => {
		router.back();
	};


	const filterPropertie = () => {
		if (typeProprieteId != "") {
			const tmpData = properties.filter(item => item.type == typeProprieteId)
			setTmpProperties(tmpData)
		} else {
			setTmpProperties(properties)
		}
	}

	
	const loadProperties = async () => {
		setLoading(true);
		const response = await fetchPropertiesGroups();
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
		} else {
			setProperties(response.data as IPropertyResumeDto[]);
			setTmpProperties(response.data as IPropertyResumeDto[]);
			setHasError(false);
		}
		setLoading(false);
	};

	useEffect(() => {
		loadProperties();
	}, []);


	useEffect(() => {
		filterPropertie();
	}, [typeProprieteId]);

	return {
		goBack,
		hasError,
		properties:propertiesTmp,
		loading,
		
	};
};
