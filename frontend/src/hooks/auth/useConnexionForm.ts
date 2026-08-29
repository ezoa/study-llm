import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { connexionFormSchema, ConnexionFormValues } from "@/lib/schemas/connexion-form.schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { LoginDto } from "@/types/user";
import { signInUser } from "@/service/user.service";
import { ROUTER } from "@/lib/router";


export const useConnexionForm = () => {
	const router = useRouter();
	const [loading, setLoading] = useState<boolean>(false);

	const form = useForm<ConnexionFormValues>({
		resolver: zodResolver(connexionFormSchema),
		defaultValues: {
			username: "",
			password: "",
		},
	});

	const onSubmit = async (data: ConnexionFormValues) => {
		console.log("resultat from connexion", data);
		setLoading(true);
		const dataToSend: LoginDto = {
			contact: data.username,
			password: data.password,
		};
		const response = await signInUser(dataToSend);

		if (response.hasError) {
			console.log("Found error is : ", response.error);
			toast(response.error || "Erreur inconue, veuillez reessayer plus tard");
			return;
		}
		setLoading(false);
		window.location.href = ROUTER.USER_HOME;
	};

	return { form, onSubmit, loading };
};
