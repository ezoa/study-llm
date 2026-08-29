import {  searchPropertiesByType } from "@/service/house.service";
import { Property } from "@/types/property";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export const usePropertiesByType = (typeProprieteId :  string) => {
	const router = useRouter();
	const [properties, setProperties] = useState<Property[]>([]);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [totalPage, setTotalPage] = useState<number>(1);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [hasError, setHasError] = useState<boolean>(false);
	const hasFetched = useRef(false);

	// --------------------------------------------------------------

	const goBack = () => {
		router.back();
	};

	const fetchMore = async () => {
		console.log(currentPage, totalPage);
		
		if (currentPage >= totalPage) return;

		const response = await searchPropertiesByType(typeProprieteId, currentPage+1);
		console.log("Fetch more respone from api ::", response.data);
		if (!response.hasError) {
			setCurrentPage(response.data?.page as number);
			setTotalPage(response.data?.totalPages as number);
			setProperties((prev) => [...prev, ...(response.data?.data as Property[])]);
		}
	};

	const loadProperties = async () => {
		setLoading(true);
		const response = await searchPropertiesByType(typeProprieteId);
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
		} else {
			setCurrentPage(response.data?.page as number);
			setTotalPage(response.data?.totalPages as number);
			setProperties(response.data?.data as Property[]);
			setHasError(false);
		}
		setLoading(false);
	};

	useEffect(() => {
		loadProperties();
	}, [typeProprieteId]);

	return {
		goBack,
		hasError,
		properties,
		loading,
		currentPage,
		totalPage,
		fetchMore,
	};
};
