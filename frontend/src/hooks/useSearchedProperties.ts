import { searchProperties } from "@/service/house.service";
import { Property } from "@/types/property";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export const useSearchedProperties = () => {
    const router = useRouter()
	const [properties, setProperties] = useState<Property[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [hasError, setHasError] = useState<boolean>(false);
	const hasFetched = useRef(false);

    // --------------------------------------------------------------

    const goBack = () => {
        router.back();
    }

	const loadProperties = async () => {
		setLoading(true);
		const response = await searchProperties();
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
		} else {
			setProperties(response.data as Property[]);
			setHasError(false);
		}
		setLoading(false);
	};


    useEffect(()=> {
        loadProperties()
    }, [])

	return {
        goBack,
		hasError,
		properties,
		loading,
	};
};
