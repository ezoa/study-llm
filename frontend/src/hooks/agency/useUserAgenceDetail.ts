import { ROUTER } from "@/lib/router";
import { findAgence } from "@/service/agency.service";
import { IAgency } from "@/types/agency";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";


export const useUserAgenceDetail = () => {
	const router = useRouter()
	const [agence, setAgence] = useState<IAgency|undefined>();
	const [loading, setLoading] = useState<boolean>(false);
	const [hasError, setHasError] = useState<boolean>(false);
	const hasFetched = useRef(false);

	

	const loadAgence = async () => {
		if (hasFetched.current) return null;

		// Set state before API call
		hasFetched.current = true;
		setLoading(true);
		const response = await findAgence();
		console.log("response from api ::", response);
		if (response.hasError) {
			toast(response.error || "Erreur inconue, veuillez reessayer plus tard");
			router.replace(ROUTER.USER_HOME)
		} else {
			setAgence(response.data as IAgency);
			setHasError(false);
		}
		setLoading(false);
	};

	useEffect(() => {
		loadAgence()
	},[])

	return {
		hasError,
        agence,
        loading
	};
};
