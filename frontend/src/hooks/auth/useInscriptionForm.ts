import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { InscriptionFormValues, inscriptionFormSchema } from "@/lib/schemas/inscription-form.schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { ICreateUser, IUserDto } from "@/types/user";
import { signUpUser } from "@/service/user.service";
import { ROUTER } from "@/lib/router";
import useNewUser from "@/store/useNewUser";

export const useInscriptionForm = () => {
	const router = useRouter();
	const [loading, setLoading] = useState<boolean>(false);
	const  {add} = useNewUser()
	const form = useForm<InscriptionFormValues>({
		resolver: zodResolver(inscriptionFormSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			contact: "",
			email: undefined,
			password: "",
			confirmPassword: "",
		},
	});

	const onSubmit = async (data: InscriptionFormValues) => {
		console.log("resultat from inscription", data);
		setLoading(true);
		const dataToSend: ICreateUser = { ...data };
		const response = await signUpUser(dataToSend);

		if (response.hasError) {
			console.log("Found error is : ", response.error);
			toast(response.error || "Erreur inconue, veuillez reessayer plus tard");
			setLoading(false);
			return;
		}
		setLoading(false);
		add(response.data as IUserDto)

		router.push(ROUTER.OTP_CONFIRM);
	};

	return { form, onSubmit, loading };
};
