"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { OfferFormValues, offerFormSchema } from "../schemas/form.schema";
import { ICreateOfferDto, IOfferDto } from "@/types/offer";
import { createOffer, createOffertype, updateOffer, updateOffertype } from "@/service/packs.service";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";

export const useOfferForm = (data? : IOfferDto ) => {
	// states
	const [loading, setLoading] = useState<boolean>(false);

	const form = useForm<OfferFormValues>({
		resolver: zodResolver(offerFormSchema),
		defaultValues: {
			title: data?.title ??  "" ,
			propertyNumber: data?.propertyNumber ?? 0,
			description: data?.description ?? "",
			durationValidityDays: data?.durationValidityDays ?? 0,
			hideAnnounceOnPlanTermination: `${data?.hideAnnounceOnPlanTermination ?? false}`,
			price: data?.price ?? 0,
			cooldownPeriodInDays: data?.cooldownPeriodInDays ??  0,
		},
	});

	const onAdd = async (data: OfferFormValues) => {
		console.log("resultat from form offer", data);
		setLoading(true);
		const dataToSend: ICreateOfferDto = { ...data, 
			hideAnnounceOnPlanTermination : data.hideAnnounceOnPlanTermination == "true"
		};
		const response = await createOffer(dataToSend);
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

	const onUpdate = async (old: IOfferDto, data: OfferFormValues) => {
		console.log("resultat from form offer type", data);
		setLoading(true);
		const dataToSend: ICreateOfferDto = { ...data, 
			hideAnnounceOnPlanTermination : data.hideAnnounceOnPlanTermination == "true"
		};
		const response = await updateOffer(old.id!, dataToSend);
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
