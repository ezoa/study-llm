'use server';

import http, { getSuccessApi, getErrorApi } from "@/lib/api/http";
import { endpoints } from "@/lib/api/endpoints";
import { IPropertyTypeDto, ICreatePropertyTypeDto } from "@/types/property";

export async function getPropertyTypes() {
  console.log("Attempting to fetch property types");
  try {
    const result = await http.get(endpoints.PROPERTIES_TYPES);
    return await getSuccessApi<IPropertyTypeDto[]>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function getPropertyType(id: string) {
  console.log("Attempting to fetch property type:", id);
  try {
    const result = await http.get(`${endpoints.PROPERTIES_TYPES}/${id}`);
    return await getSuccessApi<IPropertyTypeDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function createPropertyTypeApi(propertyType: ICreatePropertyTypeDto) {
  console.log("Attempting to create property type with data:", JSON.stringify(propertyType, null, 2));
  try {
    const result = await http.post(endpoints.PROPERTIES_TYPES, propertyType);
    return await getSuccessApi<IPropertyTypeDto>(result);
  } catch (error) {
    console.log("Property type creation error:", error);
    return await getErrorApi(error);
  }
}

export async function updatePropertyTypeApi(id: string, propertyType: Partial<ICreatePropertyTypeDto>) {
  console.log("Attempting to update property type:", id);
  try {
    const result = await http.put(`${endpoints.PROPERTIES_TYPES}/${id}`, propertyType);
    return await getSuccessApi<IPropertyTypeDto>(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}

export async function deletePropertyTypeApi(id: string) {
  console.log("Attempting to delete property type:", id);
  try {
    const result = await http.delete(`${endpoints.PROPERTIES_TYPES}/${id}`);
    return await getSuccessApi(result);
  } catch (error) {
    return await getErrorApi(error);
  }
}
