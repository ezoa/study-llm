import { searchPropertyTypes } from "@/service/house.service";
import { IPropertyTypeDto } from "@/types/property";
import { useCallback, useEffect, useRef, useState } from "react";

export const usePropertyTypesSelector = () => {
	const [selectedPropertyType, setSelectedPropertyType] = useState<string>();
 	const [propertyTypes, setPropertyTypes] = useState<IPropertyTypeDto[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [hasError, setHasError] = useState<boolean>(false);
	const hasFetched = useRef(false);

    // --------------------------------------------------------------

	const loadPropertyTypes = async () => {
		setLoading(true);
		const response = await searchPropertyTypes();
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
		} else {
			setPropertyTypes(response.data as IPropertyTypeDto[]);
			setHasError(false);
		}
		setLoading(false);
	};


    useEffect(()=> {
        loadPropertyTypes()
    }, [])

	return {
    	hasError,
		propertyTypes,
		loading,
		selectedPropertyType, setSelectedPropertyType
	};
};
