"use server";

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getSuccessApi } from "@/lib/api/http";
import { Pager } from "@/types/pager";
import { CreateVisite, IVisiteSearchDto, VisiteDto } from "@/types/visite";

export async function isVisitTaken(propertyid: string) {
	console.log("Creating visite : ", propertyid);
	try {
		const result = await http.get(endpoints.VISITE + "/check/" + propertyid);
		return await getSuccessApi<VisiteDto>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function createDemandeVisite(data: CreateVisite) {
	console.log("Creating visite : ", data);
	try {
		const result = await http.post(endpoints.VISITE, data);
		return await getSuccessApi<VisiteDto>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function listVisites(data?: IVisiteSearchDto) {
	console.log("Attempting to fetch visits for admin with : ", data);
	try {
		const result = await http.get(endpoints.ADMIN_LIST_VISITE, {
			params: data,
		});
		return await getSuccessApi<Pager<VisiteDto>>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}


export async function deleteVisite(id: string) {
	console.log("Attempting to create agency  : ", id);
	try {
		const result = await http.delete(endpoints.VISITE + "/" + id);
		return await getSuccessApi<null>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}