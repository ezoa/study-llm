'use client';
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { PropertyFormValues, propertyFormSchema } from "../schemas/form.schema";
import { ICreateProperty, Property } from "@/types/property";
import { createProperty, updateProperty } from "@/service/house.service";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";

export const usePropertyForm = (data?: Property) => {
	// states
	const [loading, setLoading] = useState<boolean>(false);

	const form = useForm<PropertyFormValues>({
		resolver: zodResolver(propertyFormSchema),
		defaultValues: {
			title: data?.title || "",
			propertyType: data?.propertyType || {}, 
			description: data?.description || "",
			address: data?.address || {}, 
			addressDetail: data?.addressDetail || "",
			coordinates: data?.coordinates || undefined,
			price: data?.price || 0,
			rentalMode: data?.rentalMode || undefined,
			floors: data?.floors || 1,
			squareFootage: data?.squareFootage || 0,
			bedrooms: data?.bedrooms || 0,
			bathrooms: data?.bathrooms || 0,
			parkingSpaces: data?.parkingSpaces || 0,
			yearBuilt: data?.yearBuilt || undefined,
			contents: data?.contents || [],
			features: [],
			enable: data?.enable !== undefined ? data.enable : true,
			forrent: data?.forrent === 1 ? true : false,
			agent: data?.agent?.id || undefined,
			agency: data?.agency?.id || undefined,
		},
	});

	const onAdd = async (formValues: PropertyFormValues) => {
		console.log("Creating property with data:", formValues);
		setLoading(true);
		
		const dataToSend: ICreateProperty = {
			title: formValues.title,
			description: formValues.description,
			propertyType: formValues.propertyType,
			address: formValues.address,
			addressDetail: formValues.addressDetail,
			coordinates: formValues.coordinates,
			price: formValues.price,
			rentalMode: formValues.rentalMode,
			floors: formValues.floors,
			squareFootage: formValues.squareFootage,
			bedrooms: formValues.bedrooms,
			bathrooms: formValues.bathrooms,
			parkingSpaces: formValues.parkingSpaces,
			yearBuilt: formValues.yearBuilt ? parseInt(formValues.yearBuilt) : undefined,
			contents: formValues.contents,
			features: formValues.features,
			agent: formValues.agent,
			agency: formValues.agency,
		};
		
		const response = await createProperty(dataToSend);
		setLoading(false);

		if (response.hasError) {
			console.log("Error creating property:", response.error);
			toast.warning(response.error || "Erreur inconnue, veuillez réessayer plus tard", { position: "top-right" });
			return;
		}
		
		toast.custom(
			(t) =>
				DefaultMsgToast({
					title: "Opération terminée",
					message: "Propriété ajoutée avec succès",
					status: "success",
				}),
			{ position: "top-center" }
		);
	};

	const onUpdate = async (old: Property, formValues: PropertyFormValues) => {
		console.log("Updating property with data:", formValues);
		setLoading(true);
		
		const dataToSend: ICreateProperty = {
			title: formValues.title,
			description: formValues.description,
			propertyType: formValues.propertyType,
			address: formValues.address,
			addressDetail: formValues.addressDetail,
			coordinates: formValues.coordinates,
			price: formValues.price,
			rentalMode: formValues.rentalMode,
			floors: formValues.floors,
			squareFootage: formValues.squareFootage,
			bedrooms: formValues.bedrooms,
			bathrooms: formValues.bathrooms,
			parkingSpaces: formValues.parkingSpaces,
			yearBuilt: formValues.yearBuilt ? parseInt(formValues.yearBuilt) : undefined,
			contents: formValues.contents,
			features: formValues.features,
			agent: formValues.agent,
			agency: formValues.agency,
		};
		
		const response = await updateProperty(old.id, dataToSend);
		setLoading(false);

		if (response.hasError) {
			console.log("Error updating property:", response.error);
			toast.warning(response.error || "Erreur inconnue, veuillez réessayer plus tard", { position: "top-right" });
			return;
		}
		
		toast.custom(
			(t) =>
				DefaultMsgToast({
					title: "Opération terminée",
					message: "Propriété modifiée avec succès",
					status: "success",
				}),
			{ position: "top-center" }
		);
	};

	return { form, onAdd, onUpdate, loading };
};
