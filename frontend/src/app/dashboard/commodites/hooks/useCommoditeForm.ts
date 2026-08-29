"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { CommoditeFormValues, commoditeFormSchema } from "../schemas/form.schema";
import { ICreateCommoditeDto, ICommoditeDto } from "@/types/commodite";
import { createCommodite , updateCommodite} from "@/service/commodite.service";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";

export const useCommoditeForm = (data? : ICommoditeDto ) => {
	// states
	const [loading, setLoading] = useState<boolean>(false);

	const form = useForm<CommoditeFormValues>({
		resolver: zodResolver(commoditeFormSchema),
		defaultValues: {
			title: data?.title ??  "" ,
		},
	});

	const onAdd = async (data: CommoditeFormValues) => {
		console.log("resultat from form offer type", data);
		setLoading(true);
		const dataToSend: ICreateCommoditeDto = { ...data };
		const response = await createCommodite(dataToSend);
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
					message: "Commodité ajoutée avec succes ",
					status: "success",
				}),
			{ position: "top-center" }
		);
	};

	const onUpdate = async (old: ICommoditeDto, data: CommoditeFormValues) => {
		console.log("resultat from form offer type", data);
		setLoading(true);
		const dataToSend: ICreateCommoditeDto = { ...data };

		const response = await updateCommodite(old.id!, dataToSend);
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
					message: "Commodité modifiée avec succes ",
					status: "success",
				}),
			{ position: "top-center" }
		);
	};

	return { form, onAdd, onUpdate, loading };
};
