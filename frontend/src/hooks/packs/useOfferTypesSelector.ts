import { searchOffertypes } from "@/service/packs.service";
import { IOfferTypeDto } from "@/types/offer";
import { useCallback, useEffect, useRef, useState } from "react";

export const useOfferTypesSelector = () => {
	const [selectedPeriod, setSelectedPeriod] = useState<string>();
 	const [offerTypes, setOfferTypes] = useState<IOfferTypeDto[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [hasError, setHasError] = useState<boolean>(false);
	const hasFetched = useRef(false);

    // --------------------------------------------------------------

	const loadOfferTypes = async () => {
		setLoading(true);
		const response = await searchOffertypes();
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
		} else {
			setOfferTypes(response.data as IOfferTypeDto[]);
			setHasError(false);
		}
		setLoading(false);
	};


    useEffect(()=> {
        loadOfferTypes()
    }, [])

	return {
    	hasError,
		offerTypes,
		loading,
		selectedPeriod, setSelectedPeriod
	};
};
