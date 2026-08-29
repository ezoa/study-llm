"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { OfferTypeFormValues, offerTypeFormSchema } from "../schemas/form.schema";
import { ICreateOfferTypeDto, IOfferTypeDto } from "@/types/offer";
import { createOffertype, updateOffertype } from "@/service/packs.service";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";

export const useOfferTypeForm = (data? : IOfferTypeDto ) => {
	// states
	const [loading, setLoading] = useState<boolean>(false);

	const form = useForm<OfferTypeFormValues>({
		resolver: zodResolver(offerTypeFormSchema),
		defaultValues: {
			title: data?.title ??  "" ,
			discountPercent: data?.discountPercent ?? 0,
			monthAggregate: `${data?.monthAggregate ??  0}`,
		},
	});

	const onAdd = async (data: OfferTypeFormValues) => {
		console.log("resultat from form offer type", data);
		setLoading(true);
		const dataToSend: ICreateOfferTypeDto = { ...data, monthAggregate: parseFloat(`${data.monthAggregate}`) };
		const response = await createOffertype(dataToSend);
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
					message: "Type d'offre ajouté avec succes ",
					status: "success",
				}),
			{ position: "top-center" }
		);
	};

	const onUpdate = async (old: IOfferTypeDto, data: OfferTypeFormValues) => {
		console.log("resultat from form offer type", data);
		setLoading(true);
		const dataToSend: ICreateOfferTypeDto = { ...data, monthAggregate: parseFloat(`${data.monthAggregate}`) };

		const response = await updateOffertype(old.id!, dataToSend);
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
