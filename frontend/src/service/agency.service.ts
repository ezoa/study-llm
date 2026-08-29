'use server';

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getSuccessApi } from "@/lib/api/http";
import { IAgency, ICreateAgency } from "@/types/agency";
import { ICreateAgencyAdminDto, IUserDto } from "@/types/user";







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




export async function createAgency(agency: ICreateAgency) {
	console.log("Attempting to create agency with data:", JSON.stringify(agency, null, 2));
	try {
		const result = await http.post(endpoints.AGENCY, agency);
		const agencyCreated = await getSuccessApi<IAgency>(result);
		return agencyCreated;
	} catch (error) {
		console.log("error is :: ", error);
		return await getErrorApi(error);
	}
}





export async function createAgencyAndAdmin(agency: ICreateAgencyAdminDto) {
	console.log("Attempting to create agency with data:", JSON.stringify(agency, null, 2));
	try {
		const result = await http.post(endpoints.AGENCY_ADMIN_CREATE, agency);
		const agencyCreated = await getSuccessApi<IAgency>(result);
		return agencyCreated;
	} catch (error) {
		console.log("error is :: ", error);
		return await getErrorApi(error);
	}
}



export async function updateAgency(id : string , data: ICreateAgency) {
	console.log("Attempting to create agency  : ", data);
	try {
		const result = await http.put(endpoints.AGENCY+ "/"+ id, data);
		return await getSuccessApi<IAgency>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}




export async function deleteAgency(id: string) {
	console.log("Attempting to delete agency  : ", id);
	try {
		const result = await http.delete(endpoints.AGENCY + "/" + id);
		return await getSuccessApi<null>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}



export async function updateAgencyStatus(id: string, actionType : boolean) {
	
	const pathAction = actionType ? "activate" : "deactivate"
	console.log("Attempting to delete agency  : ", id, pathAction, actionType);
	try {
		const result = await http.put(endpoints.AGENCY_UPDATE_STATUS(pathAction, id));
		return await getSuccessApi<IAgency>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function fetchActiveAgencies(): Promise<IAgency[]> {
  const response = await http.get("/agencies?isActive=true");
  return response.data as IAgency[];
}
