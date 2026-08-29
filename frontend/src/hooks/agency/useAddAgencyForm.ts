import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AgencyFormValues, agencyFormSchema } from "@/lib/schemas/agency-form.schema";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ROUTER } from "@/lib/router";
import { getYear } from "date-fns";
import { IAgency } from "@/types/agency";
import { createAgency } from "@/service/agency.service";

export const useAddAgencyForm = () => {
	const router = useRouter();
	const [loading, setLoading] = useState<boolean>(false);
	const [pageLoading, setPageLoading] = useState<boolean>(true);
	const hasFetched = useRef(false);

	const form = useForm<AgencyFormValues>({
		resolver: zodResolver(agencyFormSchema),
		defaultValues: {
			title: "",
			description: "",
			email: "",
			contact: "",
			banniere: "",
			logo: "",
			establismentDate: getYear(new Date())-10,
			
		  },
		
	});

	const onSubmit = async (data: AgencyFormValues) => {
		console.log("resultat from agence creation", data);
	
		
		
		setLoading(true);
		const dataToSend: IAgency = {...data};
		const response = await createAgency(dataToSend);

		if (response.hasError) {
			console.log("Found error is : ", response.error);
			toast(response.error || "Erreur inconue, veuillez reessayer plus tard");
			setLoading(false);
			return;
		}
		setLoading(false);
		router.push(ROUTER.USER_PROPRIETE);
	};



	return { form, onSubmit, loading, pageLoading };
};
