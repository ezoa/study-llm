'use server';

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getSuccessApi } from "@/lib/api/http";
import { LocalisationDto } from "@/types/property";

export interface ZoneSearchParams {
  query: string;
  limit?: number;
  country?: string;
}



export async function searchZones(params: ZoneSearchParams) {
  console.log("Searching zones with params:", params);
  try {
    const queryParams = new URLSearchParams({
      q: params.query,
      limit: params.limit?.toString() || '10',
      ...(params.country && { country: params.country })
    });
    console.log(`${endpoints.ZONE}/autocomplete?${queryParams}`);
    

    const result = await http.get(`${endpoints.ZONE}/autocomplete?${queryParams}`);
    return await getSuccessApi<LocalisationDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getZoneById(id: string) {
  console.log("Getting zone by id:", id);
  try {
    const result = await http.get(`${endpoints.ZONE}/${id}`);
    return await getSuccessApi<LocalisationDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getZonesByCity(city: string) {
  console.log("Getting zones by city:", city);
  try {
    const result = await http.get(`${endpoints.ZONE}/city/${encodeURIComponent(city)}`);
    return await getSuccessApi<LocalisationDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getZoneByGeoCode(lat: number, lng: number) {
  console.log("Getting zones by geo code:", lat, lng);
  try {
    const result = await http.get(`${endpoints.ZONE}/reverse/${lat}/${lng}`);
    return await getSuccessApi<LocalisationDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getPopularZones() {
  console.log("Getting popular zones");
  try {
    const result = await http.get(`${endpoints.ZONE}/popular`);
    return await getSuccessApi<LocalisationDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}
