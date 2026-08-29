'use server';

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getSuccessApi } from "@/lib/api/http";
import { Lieu } from "@/types/lieu";
import axios from "axios";



export async function searchLieu(text: string) {
	console.log("Attempting to fetch places for :", text);
	try {
		const result = await axios.get(`${process.env.NEXT_PUBLIC_API_GEOCODING}/autocomplete?text=${text}`);
		return getSuccessApi<any[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function detailLieu(placeId: string) {
	console.log("Attempting to fetch place detail for :", placeId);
	try {
		const result = await http.get(endpoints.LIEU_SELECT(placeId));
		return getSuccessApi<Lieu>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

