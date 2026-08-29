import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ConfirmAgencyFormValues, confirmAgencyFormSchema } from "@/lib/schemas/inscription-form.schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { CreateAdhesionDto } from "@/types/user";
import { confirmAgencyUser } from "@/service/user.service";
import { ROUTER } from "@/lib/router";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { AgencyRegisterModal } from "@/components/ui/modals/agency-register-modal";

export const useAgenceSelection = () => {
	const router = useRouter();
	const { showModal } = useDefaultModalStore();
	
	const [loading, setLoading] = useState<boolean>(false);

	const form = useForm<ConfirmAgencyFormValues>({
			resolver: zodResolver(confirmAgencyFormSchema),
			defaultValues: {
				agency: "",
			},
		});
	

	const onSubmit = async (data: ConfirmAgencyFormValues) => {
		console.log("resultat from inscription", data);
		setLoading(true);
		const dataToSend: CreateAdhesionDto = { ...data };
		const response = await confirmAgencyUser(dataToSend);

		if (response.hasError) {
			console.log("Found error is : ", response.error);
			toast(response.error || "Erreur inconue, veuillez reessayer plus tard");
			setLoading(false);
			return;
		}
		setLoading(false);
		showModal(AgencyRegisterModal)
		
	};

	return { form, onSubmit, loading };
};
