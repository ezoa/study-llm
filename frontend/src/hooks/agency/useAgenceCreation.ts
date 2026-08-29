import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { InscriptionAgencyFormValues, InscriptionAgencyUserFormValues, inscriptionAgencyFormSchema, inscriptionAgencyUserFormSchema } from "@/lib/schemas/inscription-agence-form.schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import {  ICreateAgencyAdminDto } from "@/types/user";
import { ROUTER } from "@/lib/router";
import { useDefaultModalStore } from "@/store/useDefaultModalStore";
import { AgencyRegisterModal } from "@/components/ui/modals/agency-register-modal";
import { createAgencyAndAdmin } from "@/service/agency.service";

export const useAgenceCreation = () => {
	const router = useRouter();
	const [step, setStep] = useState(1);
	const [dataCreation, setDataCreation] = useState<ICreateAgencyAdminDto>();
	const { showModal } = useDefaultModalStore();
	
	const [loading, setLoading] = useState<boolean>(false);

	const formAgency = useForm<InscriptionAgencyFormValues>({
			resolver: zodResolver(inscriptionAgencyFormSchema),
			defaultValues: {
				title: "",
				description: "",
				agencyContact: undefined,
				agencyEmail: undefined,

				establismentDate: undefined,
			},
		});
	

		
	const formUser = useForm<InscriptionAgencyUserFormValues>({
		resolver: zodResolver(inscriptionAgencyUserFormSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			contact: "",
			email: undefined,
			password: "",
			confirmPassword: "",
		},
	});


	const onSubmit = async (data: InscriptionAgencyFormValues | InscriptionAgencyUserFormValues) => {
		//showModal(AgencyRegisterModal)
		//return ;
		console.log("resultat from inscription", data, "step == ", step);
		setLoading(true);
		
		if (step == 1) {
			setDataCreation(data)
			setStep(2)
			setLoading(false);
			return ;
		}
		const dataToSend : ICreateAgencyAdminDto = {
			...dataCreation,
			...data
		} 
		console.log("Data Creation : ", dataToSend);
		
		const response = await createAgencyAndAdmin(dataToSend);

		if (response.hasError) {
			console.log("Found error is : ", response.error);
			toast(response.error || "Erreur inconue, veuillez reessayer plus tard");
			setLoading(false);
			return;
		}
		setLoading(false);
		showModal(AgencyRegisterModal)
		
	};

	return { formAgency, formUser , onSubmit, loading , step};
};
