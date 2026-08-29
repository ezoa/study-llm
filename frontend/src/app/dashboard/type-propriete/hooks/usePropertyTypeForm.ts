'use client';
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { PropertyTypeFormValues, propertyTypeFormSchema } from "../schemas/form.schema";
import { ICreatePropertyTypeDto, IPropertyTypeDto } from "@/types/property";
import { createPropertytype , updatePropertytype} from "@/service/house.service";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";
import { RentOrSaleEnum } from "@/types/enums/property.enum";

export const usePropertyTypeForm = (data? : IPropertyTypeDto ) => {
	// states
	const [loading, setLoading] = useState<boolean>(false);

	const form = useForm<PropertyTypeFormValues>({
		resolver: zodResolver(propertyTypeFormSchema),
		defaultValues: {
			title: data?.title ??  "" ,
			forrent: data?.forrent != undefined && data?.forrent != null  ?  (
				data?.forrent ? RentOrSaleEnum.RENT :  RentOrSaleEnum.SALE
			) :  RentOrSaleEnum.NONE,
			isresidence: data?.isresidence != undefined && data?.isresidence != null && data?.isresidence ?  "true" :  "false",
			enable: data?.enable ?? true,
			icon: data?.icon ?? "",
			displaySurfaceOnMiniature: data?.displaySurfaceOnMiniature ?? false,
		},
	});


	const getCorrectValues = (data: PropertyTypeFormValues) => {
		let forrent: boolean | undefined;
		switch (data.forrent) {
			case RentOrSaleEnum.RENT:
				forrent = true
				break;
			case RentOrSaleEnum.SALE:
				forrent = false
				break;
			default:
				forrent = undefined
				break;
		}
		return { ...data ,  forrent , isresidence : data.isresidence == "true" ? true : false };
	}

	const onAdd = async (data: PropertyTypeFormValues) => {
		console.log("resultat from form offer type", data);
		setLoading(true);
		const dataToSend: ICreatePropertyTypeDto = getCorrectValues(data)
		const response = await createPropertytype(dataToSend);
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
					message: "Type de propriété ajouté avec succes ",
					status: "success",
				}),
			{ position: "top-center" }
		);
	};

	const onUpdate = async (old: IPropertyTypeDto, data: PropertyTypeFormValues) => {
		console.log("resultat from form offer type", data);
		setLoading(true);
		const dataToSend: ICreatePropertyTypeDto = getCorrectValues(data)

		const response = await updatePropertytype(old.id!, dataToSend);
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
					message: "Type de propriété modifié avec succes ",
					status: "success",
				}),
			{ position: "top-center" }
		);
	};

	return { form, onAdd, onUpdate, loading };
};
