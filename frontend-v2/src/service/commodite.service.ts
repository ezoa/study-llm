"use server";

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getSuccessApi } from "@/lib/api/http";
import {  ICreateCommoditeDto, ICommoditeDto } from "@/types/commodite";








export async function searchCommodites() {
	console.log("Fetching properties types : ");
	try {
    	const result = await http.get(endpoints.COMMODITE)
		return await  getSuccessApi<ICommoditeDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}





export async function createCommodite(data: ICreateCommoditeDto) {
	console.log("Create offers types : ",data);
	try {
    	const result = await http.post(endpoints.COMMODITE, data)
		return await  getSuccessApi<ICommoditeDto>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function updateCommodite(id: string, data: ICreateCommoditeDto) {
	console.log("Update offers types : ", data);
	try {
    	const result = await http.put(endpoints.COMMODITE+"/"+id, data)
		return await  getSuccessApi<ICommoditeDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function deleteCommodite(id: string) {
	console.log("Deleting offers type with id : ", id);
	try {
    	const result = await http.delete(`${endpoints.COMMODITE}/${id}`)
		return await  getSuccessApi<ICommoditeDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}



