import { ROUTER } from "@/lib/router";
import { debounce } from "@/lib/utils";
import { searchLieu } from "@/service/lieu.service";
import useZoneSearchSelect from "@/store/useZoneSearchSelectStore";
import { Lieu } from "@/types/lieu";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export const useZoneSearch = () => {
	const { id } = useParams<{ id: string }>();
	const router = useRouter();
	const [lieux, setLieux] = useState<Lieu[]>([]);
	
	const [selectedLieu, setSelectedLieu] = useState<Lieu | null>(null);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [hasError, setHasError] = useState<boolean>(false);
	const hasFetched = useRef(false);

	
	const loadLieux = async (name: string) => {
		setLoading(true);
		const response = await searchLieu(name);
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
		} else {
			setLieux(response.data as Lieu[]);
			setHasError(false);
		}
		setLoading(false);
	};

	const handleInputChange = (event: any) => {
		console.log("Input has changed : ", event.target.value);
		const searchWord: string = event.target.value;
		if (searchWord && searchWord.length > 2) debounceSearch(event.target.value);
	};

	const debounceSearch = useCallback(
		debounce(async (query: string) => {
			hasFetched.current = false;
			loadLieux(query);
		}, 500),
		[]
	);

	useEffect(() => {
		useZoneSearchSelect.subscribe(store => {
			setSelectedLieu(store.selectedLieu)
		})
	}, [])

	return {
		hasError,
        lieux,
        loading,
        selectedLieu,
        handleInputChange
	};
};
