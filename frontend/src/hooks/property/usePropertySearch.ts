"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { PropertySearchFormValues, propertySearchFormSchema } from "@/lib/schemas/property-search-form.schema";
import { IPropertySearchDto, Property } from "@/types/property";
import { useRouter, useSearchParams } from "next/navigation";
import { ROUTER } from "@/lib/router";
import { fromBase64Unicode, toBase64Unicode } from "@/lib/utils";
import { useEffect } from "react";

export const usePropertySearch = () => {
	const searchParams = useSearchParams();
	const router = useRouter();

	const passQuerryParams = (): IPropertySearchDto => {
		const searchQuery = searchParams.get("q");
		if (!searchQuery) {
			return {
				page: 0,
				limit: 20,
			};
		}
		const { prixMax, prixMin, ...rest } = JSON.parse(fromBase64Unicode(searchQuery));
		let priceRange: number[] | undefined = undefined;
		if (prixMax && prixMin) {
			priceRange = [prixMin, prixMax];
		}
		return { ...rest, priceRange };
	};

	const form = useForm<PropertySearchFormValues>({
		resolver: zodResolver(propertySearchFormSchema),
		defaultValues: passQuerryParams(),
	});

	const reset = () => {
		form.reset({});
		router.push(ROUTER.HOUSE_SEARCH(""));
	};

	const onSubmit = async (data: PropertySearchFormValues) => {
		console.log("resultat from search property", data);
		const dataToSend: IPropertySearchDto = { ...data, page: 0, limit: 20 };
		if (data.priceRange && data.priceRange!.length > 1) {
			dataToSend.prixMax = data.priceRange![1];
			dataToSend.prixMin = data.priceRange![0];
		}
		delete (dataToSend as any)["priceRange"];
		// convertir en Base 64 et envoyer dans l'url, echapper les accents
		const base64Data = toBase64Unicode(JSON.stringify(dataToSend));
		router.push(ROUTER.HOUSE_SEARCH(base64Data));
	};

	useEffect(() => {
		const data = passQuerryParams();
		form.setValue("bath", data.bath);
		form.setValue("bedroom", data.bedroom);
		form.setValue("city", data.city);
		form.setValue("priceRange", data.priceRange);
		form.setValue("type", data.type);
	}, [searchParams.get("q")]);
	return { form, onSubmit, reset };
};
