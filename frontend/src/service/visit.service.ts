'use server';

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getSuccessApi } from "@/lib/api/http";
import { CreateVisite, VisiteDto } from "@/types/visite";


export async function isVisitTaken(propertyid: string) {
	console.log("Creating visite : ", propertyid);
	try {
    	const result = await http.get(endpoints.VISITE+"/check/"+propertyid)
		return await  getSuccessApi<VisiteDto>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}




export async function createDemandeVisite(data: CreateVisite) {
	console.log("Creating visite : ", data);
	try {
    	const result = await http.post(endpoints.VISITE, data)
		return await  getSuccessApi<VisiteDto>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}





