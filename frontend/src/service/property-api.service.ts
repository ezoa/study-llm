'use server';

import http, { getSuccessApi, getErrorApi } from "@/lib/api/http";
import { endpoints } from "@/lib/api/endpoints";
import { IPropertyDto, ICreatePropertyDto } from "@/types/property";

export async function createProperty(property: ICreatePropertyDto) {
  console.log("Attempting to create property with data:", JSON.stringify(property, null, 2));
  try {
    const result = await http.post(endpoints.PROPERTIES_API, property);
  
    return await getSuccessApi<IPropertyDto>(result);
  } catch (error) {
    console.log("Property creation error:", error);
    return await getErrorApi(error);
  }
}

export async function getProperties() {
  console.log("Attempting to fetch properties");
  try {
    const result = await http.get(endpoints.PROPERTIES_API);
    return await getSuccessApi<IPropertyDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getProperty(id: string) {
  console.log("Attempting to fetch property:", id);
  try {
    const result = await http.get(`${endpoints.PROPERTIES_API}/${id}`);
    return await getSuccessApi<IPropertyDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function updateProperty(id: string, property: Partial<ICreatePropertyDto>) {
  console.log("Attempting to update property:", id);
  try {
    const result = await http.put(`${endpoints.PROPERTIES_API}/${id}`, property);
    return await getSuccessApi<IPropertyDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function deleteProperty(id: string) {
  console.log("Attempting to delete property:", id);
  try {
    const result = await http.delete(`${endpoints.PROPERTIES_API}/${id}`);
    return await getSuccessApi(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}
