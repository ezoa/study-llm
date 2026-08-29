import { generateFingerprint } from "@/lib/fingerprint";
import { ROUTER } from "@/lib/router";
import { findProperty } from "@/service/house.service";
import usePropriete from "@/store/usePropriete";
import { Property } from "@/types/property";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export const usePropertyDetail = () => {
	const { id } = useParams<{ id: string }>();
	const [property, setProperties] = useState<Property | undefined>(undefined);
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);
	const [hasError, setHasError] = useState<boolean>(false);
	const hasFetched = useRef(false);
	const router = useRouter();
	const {add} = usePropriete()

	const toReservation = () => {
		add(property as Property)
		router.push(ROUTER.HOUSE_RESERVATION(id));
	};

	const loadCurrentProperty = async () => {
		setLoading(true);
		const response = await findProperty(id, await generateFingerprint());
		console.log("response from api ::", response.data);
		if (response.hasError) {
			setHasError(true);
			setError(error as string);
		} else {
			setProperties(response.data as Property);
			setHasError(false);
		}
		setLoading(false);
	};

	useEffect(() => {
		loadCurrentProperty();
	}, []);

	return {
        property, 
        loading,
		toReservation,
	};
};
