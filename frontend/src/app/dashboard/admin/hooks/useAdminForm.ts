import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AdminFormValues, adminFormSchema } from "../schemas/form.schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { ICreateAdmin, IAdminDto } from "@/types/admin";
import { creatAdmin, updateAdmin } from "@/service/admin.service";
import { DefaultMsgToast } from "@/components/ui/modals/default-toast";

export const useAdminForm = (data?: IAdminDto) => {
	const router = useRouter();
	const [loading, setLoading] = useState<boolean>(false);
	const form = useForm<AdminFormValues>({
		resolver: zodResolver(adminFormSchema),
		defaultValues: {
			firstName: data?.firstName ?? "",
			lastName: data?.lastName ?? "",
			contact: data?.contact ?? undefined,
			email: data?.email ?? "",
			password: data?.email ?? "", // hack pour contourner la contrainte sur le mdp
		},
	});

	const onAdd = async (data: AdminFormValues) => {
		console.log("resultat from onAdd client", data);
		setLoading(true);
		const dataToSend: ICreateAdmin = { ...data };
		const response = await creatAdmin(dataToSend);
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
					message: "Client ajouté avec succes ",
					status: "success",
				}),
			{ position: "top-center" }
		);
	};

	const onUpdate = async (old: IAdminDto, data: AdminFormValues) => {
		console.log("resultat from onUpdate client", data);
		setLoading(true);
		const dataToSend: ICreateAdmin = { ...data };
        
		const response = await updateAdmin(old.id, dataToSend);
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
					message: "Client modifié avec succes ",
					status: "success",
				}),
			{ position: "top-center" }
		);
	};

	return { form, onAdd, onUpdate, loading };
};
