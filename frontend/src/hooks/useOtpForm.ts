import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ConfirmOtpFormValues, confirmOtpFormSchema } from "@/lib/schemas/inscription-form.schema";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { OtpDto } from "@/types/user";
import { confirmOtpUser, disconnectUser } from "@/service/user.service";
import { ROUTER } from "@/lib/router";
import useNewUser from "@/store/useNewUser";


export const useOtpForm = () => {
	const router = useRouter();
	const [loading, setLoading] = useState<boolean>(false);
	const  {user} = useNewUser()
	const form = useForm<ConfirmOtpFormValues>({
		resolver: zodResolver(confirmOtpFormSchema),
		defaultValues: {
			otp: ""
		},
	});

	const onSubmit = async (data: ConfirmOtpFormValues) => {
		console.log("resultat from connexion", data);
		setLoading(true);
		const dataToSend: OtpDto = {otp: data.otp, contact : user?.contact };
		// envoie avec le accessToken Recu
		const response = await confirmOtpUser(dataToSend);

		if (response.hasError) {
			console.log("Found error is : ", response.error);
			toast(response.error || "Erreur inconue, veuillez reessayer plus tard");
			setLoading(false);
			return;
		}
		setLoading(false);
		router.push(ROUTER.INSCRIPTION_FINISH);
	};


	const goBack = async () => {
		await disconnectUser()
		router.replace(ROUTER.HOME)
	}


	useEffect(()=> {
		if (!user) {
			router.replace(ROUTER.CONNEXION)
		}
	}, [])

	return { form, onSubmit, loading , goBack};
};
