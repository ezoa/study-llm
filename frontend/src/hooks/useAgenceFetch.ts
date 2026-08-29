import { fetchAgences } from "@/service/agency.service";
import { IAgency } from "@/types/agency";
import { useCallback, useEffect, useRef, useState } from "react";

export const useAgenceFetch = () => {
	const [agences, setAgences] = useState<IAgency[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [hasError, setHasError] = useState<boolean>(false);
	const hasFetched = useRef(false);

	

	const loadAgences = async () => {
		if (hasFetched.current) return null;

		// Set state before API call
		hasFetched.current = true;
		setLoading(true);
		const response = await fetchAgences();
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
		} else {
			setAgences(response.data as IAgency[]);
			setHasError(false);
		}
		setLoading(false);
	};

	useEffect(() => {
		loadAgences()
	},[])

	return {
		hasError,
        agences,
        loading
	};
};
