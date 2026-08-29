"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { connexionFormSchema, ConnexionFormValues } from "@/lib/schemas/connexion-form.schema";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { LoginDto } from "@/types/user";
import { signInUser } from "@/service/user.service";
import { ROUTER } from "@/lib/router";
import { IAgencyCreationParamsPage } from "@/types/agency";
import { fromBase64Unicode } from "@/lib/utils";

export const useConnexionForm = () => {
	const searchParams = useSearchParams();
	const router = useRouter();
	const [loading, setLoading] = useState<boolean>(false);




	const gePassedQueries = (): IAgencyCreationParamsPage | null => {
		const searchQuery = searchParams.get("q");
		if (searchQuery) {
			const base64Data: IAgencyCreationParamsPage = JSON.parse(fromBase64Unicode(searchQuery));
			return base64Data;
		}
		return null;
	};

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
		if (gePassedQueries()) {
			const data = gePassedQueries() as IAgencyCreationParamsPage
			window.location.href = ROUTER.AGENCY_APP(data.mode);
		} else {
			window.location.href = ROUTER.USER_HOME;
		}
		
	};

	return { form, onSubmit, loading };
};
