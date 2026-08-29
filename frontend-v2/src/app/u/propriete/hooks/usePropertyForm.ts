"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { PropertyFormValues, propertyFormSchema } from "../schemas/form.schema";
import { ICreateProperty, Property } from "@/types/property";
import { createProperty, updateProperty } from "@/service/house.service";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";

export const usePropertyForm = (data? : Property ) => {
	// states
	const [loading, setLoading] = useState<boolean>(false);

	const form = useForm<PropertyFormValues>({
		resolver: zodResolver(propertyFormSchema),
		defaultValues: {
			title: "",
			type: {}, // Doit être adapté en fonction de `IPropertyTypeDto`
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
			yearBuilt: 0,
			contents: [],
		  },
	});

	const onAdd = async (data: PropertyFormValues) => {
		console.log("resultat from form offer", data);
		setLoading(true);
		const dataToSend: ICreateProperty = { ...data,
			propertyType : data.type,
		 };
		const response = await createProperty(dataToSend);
		setLoading(false);

		if (response.hasError) {
			console.log("Found error is : ", response.error);
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
			return;
		}
		toast.custom(
			(t) =>
				DefaultMsgToast({
					title: "Opération terminée",
					message: "Offre ajoutée avec succes ",
					status: "success",
				}),
			{ position: "top-center" }
		);
	};

	const onUpdate = async (old: Property, data: PropertyFormValues) => {
		console.log("resultat from form offer type", data);
		setLoading(true);
		const dataToSend: ICreateProperty = { ...data,
			propertyType : data.type,
		 };
		const response = await updateProperty(old.id!, dataToSend);
		setLoading(false);

		if (response.hasError) {
			console.log("Found error is : ", response.error);
			toast.warning(response.error || "Erreur inconue, veuillez reessayer plus tard", { position: "top-right" });
			return;
		}
		toast.custom(
			(t) =>
				DefaultMsgToast({
					title: "Opération terminée",
					message: "Type d'offre modifié avec succes ",
					status: "success",
				}),
			{ position: "top-center" }
		);
	};

	return { form, onAdd, onUpdate, loading };
};
