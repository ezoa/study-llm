import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { PropertyFormValues, propertyFormSchema } from "@/lib/schemas/property-form.schema";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ROUTER } from "@/lib/router";
import { ICreateProperty } from "@/types/property";
import { createProperty, isUserAuthorized } from "@/service/house.service";
import { RentOrSaleEnum } from "@/types/enums/property.enum";
import useZoneSearchSelect from "@/store/useZoneSearchSelectStore";
import { Lieu } from "@/types/lieu";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { NoActiveSubscription } from "@/components/ui/modals/no-active-subscription-modal";

export const useAddPropertyForm = () => {
	const router = useRouter();
	const [loading, setLoading] = useState<boolean>(false);
	const [pageLoading, setPageLoading] = useState<boolean>(true);
	const hasFetched = useRef(false);


	const { remove } = useZoneSearchSelect();
	const { showModal } = useDefaultModalStore();

	const form = useForm<PropertyFormValues>({
		resolver: zodResolver(propertyFormSchema),
		defaultValues: {
			title: "",
			propertyType: {}, // Doit être adapté en fonction de `IPropertyTypeDto`
			description: "",
			address: {}, // Doit correspondre au type `Lieu`
			addressDetail: "",
			location: "",
			price: 0,
			rentalMode: undefined,
			floors: 0,
			squareFootage: 0,
			saloon: 0,
			bedrooms: 0,
			bathrooms: 0,
			maxPeople: 0,
			parkingSpaces: 0,
			yearBuilt: undefined,
			contents: [],
		},
	});

	const getCorrectValues = (data: PropertyFormValues) => {
		let forrent: boolean | undefined;
		switch (data.forrent) {
			case RentOrSaleEnum.RENT:
				forrent = true;
				break;
			case RentOrSaleEnum.SALE:
				forrent = false;
				break;
			default:
				forrent = undefined;
				break;
		}

		// extraire les coordonnees du lieu
		const { lat, lng } = (data.address as Lieu).coordinate;
		return {
			...data,
			forrent,
			coordinates: {
				latitude: lat,
				longitude: lng,
			},
		} as ICreateProperty;
	};

	const onSubmit = async (data: PropertyFormValues) => {
		console.log("resultat from inscription", data);
		data.rentalMode = "jour";
		if (!data.contents || data.contents?.length < 3) {
			toast.warning("Veuillez ajouter au moins 3 images");
			return;
		}
		if (!data.address || Object.values(data.address).length < 1) {
			toast.warning("Veuillez precisier l'adresse");
			return;
		}

		setLoading(true);
		const dataToSend: ICreateProperty = getCorrectValues(data);
		remove(); // vider la selection de la zone
		const response = await createProperty(dataToSend);

		if (response.hasError) {
			console.log("Found error is : ", response.error);
			toast(response.error || "Erreur inconue, veuillez reessayer plus tard");
			setLoading(false);
			return;
		}
		setLoading(false);
		router.push(ROUTER.USER_PROPRIETE);
	};

	const checkRightsForCreation = async () => {
		if (hasFetched.current) return null;

		// Set state before API call
		hasFetched.current = true;
		setPageLoading(true);
		const response = await isUserAuthorized();
		if (response.hasError) {
			console.log("Found error is : ", response.error);
			showModal(NoActiveSubscription);
			return;
		}
		setPageLoading(false);
	};

	useEffect(() => {
		// verifier que le user connecté a le droit
		checkRightsForCreation();
		setPageLoading(false);
	}, []);

	return { form, onSubmit, loading, pageLoading };
};
