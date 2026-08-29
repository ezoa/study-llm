import { agencyFormSchema, AgencyFormValues } from "@/lib/schemas/agency-form.schema";
import { IAgency } from "@/types/agency";
import { useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { updateAgency } from "@/service/agency.service";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const useAgencyForm = (agency: IAgency) => {
	const router = useRouter();
	const [loading, setLoading] = useState<boolean>(false);

	const form = useForm<AgencyFormValues>({
		resolver: zodResolver(agencyFormSchema),
		defaultValues: {
			title: agency.title ?? "",
			description: agency.description ?? "",
			email: agency.email ?? "",
			contact: agency.contact ?? "",
			banniere: agency.title ?? "",
			logo: agency.title ?? "",
			establismentDate: agency.establismentDate,
		},
	});

	const onSubmit = async (data: AgencyFormValues) => {
		console.log("resultat from agence creation", data);

		setLoading(true);
		const dataToSend: IAgency = { ...data, id: agency.id };
		const response = await updateAgency(agency.id as string, dataToSend);

		if (response.hasError) {
			console.log("Found error is : ", response.error);
			toast(response.error || "Erreur inconue, veuillez reessayer plus tard");
			setLoading(false);
			return;
		}
		toast.success("Modification enregistrée");
		setLoading(false);

		setTimeout(() => {
			//refresh page
			if (window) {
				window.location.reload();
			} else {
				router.refresh();
			}
		}, 1000);
	};

	return { form, onSubmit, loading };
};
