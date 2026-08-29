'use server';

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getSuccessApi } from "@/lib/api/http";
import { IAgency } from "@/types/agency";
import { IUserDto } from "@/types/user";

export async function fetchAgences() {
	console.log("Attempting to fetch agencies for :");
	try {
		const result = await http.get(endpoints.AGENCY);
		return await getSuccessApi<IAgency[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}


export async function findAgence() {
	console.log("Attempting to fetch agencies for :" , endpoints.MY_AGENCY);
	try {
		const result = await http.get(endpoints.MY_AGENCY);
		return await getSuccessApi<IAgency>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}




export async function findAgenceMembers() {
	console.log("Attempting to fetch agencies users :" , endpoints.MY_AGENCY);
	try {
		const result = await http.get(endpoints.AGENCY_USERS);
		return await getSuccessApi<IUserDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}




export async function createAgency(data: IAgency) {
	console.log("Attempting to create agency  : ", data);
	try {
		const result = await http.post(endpoints.AGENCY);
		return getSuccessApi<IAgency>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}




export async function updateAgency(data: IAgency) {
	console.log("Attempting to create agency  : ", data);
	try {
		const result = await http.put(endpoints.AGENCY+ "/"+ data.id, data);
		return await getSuccessApi<IAgency>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}
