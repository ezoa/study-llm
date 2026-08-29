"use server";

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getSuccessApi } from "@/lib/api/http";
import { Lieu } from "@/types/lieu";

export async function searchLieu(text: string) {
	console.log("Attempting to fetch places for :", text);
	try {
		const result = await http.get(endpoints.LIEU_AUTOCOMPLETE(text), {
			params: { text }
		});
		return getSuccessApi<Lieu[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}



export async function detailLieu(placeId: string) {
	console.log("Attempting to fetch places for :", placeId);
	try {
		const result = await http.get(endpoints.LIEU_SELECT, {
			params: { id : placeId }
		});
		return getSuccessApi<Lieu>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

