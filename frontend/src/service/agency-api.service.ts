'use server';

import http, { getSuccessApi, getErrorApi } from "@/lib/api/http";
import { endpoints } from "@/lib/api/endpoints";
import { IAgencyDto } from "@/types/user";

export async function getAgencies() {
  console.log("Attempting to fetch agencies");
  try {
    const result = await http.get(endpoints.AGENCY);
    return await getSuccessApi<IAgencyDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getAgency(id: string) {
  console.log("Attempting to fetch agency:", id);
  try {
    const result = await http.get(`${endpoints.AGENCY}/${id}`);
    return await getSuccessApi<IAgencyDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function createAgencyApi(agency: Partial<IAgencyDto>) {
  console.log("Attempting to create agency with data:", JSON.stringify(agency, null, 2));
  try {
    const result = await http.post(endpoints.AGENCY, agency);
    return await getSuccessApi<IAgencyDto>(result);
  } catch (error) {
    console.log("Agency creation error:", error);
    return await getErrorApi(error);
  }
}

export async function updateAgencyApi(id: string, agency: Partial<IAgencyDto>) {
  console.log("Attempting to update agency:", id);
  try {
    const result = await http.put(`${endpoints.AGENCY}/${id}`, agency);
    return await getSuccessApi<IAgencyDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function deleteAgencyApi(id: string) {
  console.log("Attempting to delete agency:", id);
  try {
    const result = await http.delete(`${endpoints.AGENCY}/${id}`);
    return await getSuccessApi(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getMyAgency() {
  console.log("Attempting to fetch my agency");
  try {
    const result = await http.get(endpoints.MY_AGENCY);
    return await getSuccessApi<IAgencyDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}
