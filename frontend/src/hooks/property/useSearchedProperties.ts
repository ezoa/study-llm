'use client';

import { fromBase64Unicode } from "@/lib/utils";
import {  searchAndFilterProperties, searchPropertiesByType } from "@/service/house.service";
import { IPropertySearchDto, Property } from "@/types/property";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export const useSearchedProperties = () => {
	const searchParams = useSearchParams()
	const [properties, setProperties] = useState<Property[]>([]);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [totalPage, setTotalPage] = useState<number>(1);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [hasError, setHasError] = useState<boolean>(false);
	const hasFetched = useRef(false);

	// --------------------------------------------------------------

	const passQuerryParams = ():IPropertySearchDto => {
		const searchQuery = searchParams.get("q")
		if (!searchQuery) {
			return {
				page: 0,
				limit:20
			};
		}
		const base64Data = JSON.parse(fromBase64Unicode(searchQuery))
		return {...base64Data}
	}


	const fetchMore = async () => {
		console.log(currentPage, totalPage);
		
		if (currentPage >= totalPage) return;

		
	};

	const loadProperties = async () => {
		const data = passQuerryParams();
		console.log("parameters data to fetch :: ", data);

		
		setLoading(true);
		const response = await searchAndFilterProperties(data);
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
	}, [searchParams.get("q")]);

	return {
		hasError,
		properties,
		loading,
		currentPage,
		totalPage,
		fetchMore,
	};
};
