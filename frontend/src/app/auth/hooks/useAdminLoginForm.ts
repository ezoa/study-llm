import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { connexionAdminFormSchema, ConnexionAdminFormValues } from "@/lib/schemas/connexion-admin-form.schema";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { LoginDto } from "@/types/user";
import { signInUser } from "@/service/user.service";
import { ROUTER } from "@/lib/router";
import { LoginAdminDto } from "@/types/admin";


export const useAdminLoginForm = () => {
	const router = useRouter();
	const [loading, setLoading] = useState<boolean>(false);

	const form = useForm<ConnexionAdminFormValues>({
		resolver: zodResolver(connexionAdminFormSchema),
		defaultValues: {
			username: "",
			password: "",
		},
	});

	const onSubmit = async (data: ConnexionAdminFormValues) => {
		console.log("resultat from connexion", data);
		setLoading(true);
		const dataToSend: LoginAdminDto = {
			email: data.username,
			password: data.password,
		};
		const response = await signInUser(dataToSend);

		if (response.hasError) {
			console.log("Found error is : ", response.error);
			toast(response.error || "Erreur inconue, veuillez reessayer plus tard");
			return;
		}
		setLoading(false);
		router.push(ROUTER.DASHBOARD_HOME);
	};

	return { form, onSubmit, loading };
};
