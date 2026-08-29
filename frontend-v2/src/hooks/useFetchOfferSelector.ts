import { searchOffers } from "@/service/packs.service";
import { IOfferDto } from "@/types/offer";
import { useCallback, useEffect, useRef, useState } from "react";

export const useFetchOfferSelector = () => {
	const [selectedOffer, setSelectedOffer] = useState<string>();
 	const [offers, setOffers] = useState<IOfferDto[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [hasError, setHasError] = useState<boolean>(false);
	const hasFetched = useRef(false);

    // --------------------------------------------------------------

	const loadOfferTypes = async () => {
		setLoading(true);
		const response = await searchOffers();
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
		} else {
			setOffers(response.data as IOfferDto[]);
			setHasError(false);
		}
		setLoading(false);
	};


    useEffect(()=> {
        loadOfferTypes()
    }, [])

	return {
    	hasError,
		offers,
		loading,
		selectedOffer, setSelectedOffer
	};
};
