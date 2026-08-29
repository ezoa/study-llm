'use server';

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getfpHttp, getSuccessApi } from "@/lib/api/http";
import { Pager } from "@/types/pager";
import { ICreateProperty, ICreatePropertyTypeDto, IPropertyResumeDto, IPropertySearchDto, IPropertyTypeDto, Property } from "@/types/property";

export async function findProperty(id: string, figerprint: string) {
	console.log("Getting property with ID :  ", id, figerprint);
	try {
		const result = await (await getfpHttp(figerprint)).get(endpoints.PROPERTIES + "/find/" + id);
		return await getSuccessApi<Property>(result);
	} catch (error) {
		console.log("+ Getting property with ID  ", error );
		
		return await getErrorApi(error);
	}
}

export async function searchAndFilterProperties(data: IPropertySearchDto) {
	console.log("Fetching properties ", http.getUri(),endpoints.PROPERTIES, "dfe");
	
	try {
		const result = await http.get(endpoints.PROPERTIES, {
			params: data,
		});
		return await getSuccessApi<Pager<Property>>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

// Get user's own properties (for business dashboard)
export async function getUserProperties(data?: IPropertySearchDto) {
	console.log("Fetching user properties");
	try {
		const result = await http.get(endpoints.MY_PROPERTIES, {
			params: data,
		});
		return await getSuccessApi<Pager<Property>>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

// Check if user has rights to create properties
export async function checkUserRights() {
	console.log("Checking user rights to create properties");
	try {
		const result = await http.get(endpoints.PROPERTIES_CHECKING);
		return await getSuccessApi<any>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function searchProperties(page?: number) {
	console.log("Fetching properties ", http.getUri(),endpoints.PROPERTIES, "dfe");
	const queryParams: any = {};
	if (page) {
		queryParams["page"] = page;
	}
	try {
		const result = await http.get(endpoints.PROPERTIES, {
			params: queryParams,
		});
		return await getSuccessApi<Pager<Property>>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function searchPropertiesByType(type :string , page?: number) {
	console.log("Fetching properties ");
	const queryParams: any = {type};
	if (page) {
		queryParams["page"] = page;
	}
	try {
		const result = await http.get(endpoints.PROPERTIES, {
			params: queryParams,
		});
		return await getSuccessApi<Pager<Property>>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function fetchPropertiesGroups() {
	console.log("Fetching properties ");
	try {
		const result = await http.get(endpoints.PROPERTIES_GROUPS);
		return await getSuccessApi<IPropertyResumeDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function listMyProperties(data?: IPropertySearchDto) {
	console.log("Fetching properties own ");
	try {
		const result = await http.get(endpoints.MY_PROPERTIES, {
			params: data,
		});
		return await getSuccessApi<Pager<Property>>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function createProperty(data: ICreateProperty) {
	console.log("Creating properties : ", data);
	try {
		const result = await http.post(endpoints.PROPERTIES, data);
		return await getSuccessApi<Property[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function updateProperty(id: string, data: ICreateProperty) {
	console.log("Update offers types : ", data);
	try {
		const result = await http.put(endpoints.PROPERTIES + "/" + id, data);
		return await getSuccessApi<Property[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function deleteProperty(id: string) {
	console.log("Deleting offers type with id : ", id);
	try {
		const result = await http.delete(`${endpoints.PROPERTIES}/${id}`);
		return await getSuccessApi<Property[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function isUserAuthorized() {
	console.log("Checking if user has right to create house ");
	try {
		const result = await http.get(`${endpoints.PROPERTIES_CHECKING}`);
		return await getSuccessApi<any>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function addToFavorites(propertyId: string) {
	console.log("Add property to user favorite ");
	try {
		const result = await http.put(`${endpoints.PROPERTIES_FAVORITES(propertyId)}`);
		return await getSuccessApi<any>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function removeFromFavorites(propertyId: string) {
	console.log("Remove property from user favorite ");
	try {
		const result = await http.delete(`${endpoints.PROPERTIES_FAVORITES(propertyId)}`);
		return await getSuccessApi<any>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

// ---------------------------------------------------
// ---------------------------------------------------
// -----------------------TYPES----------------------
// ---------------------------------------------------

export async function searchPropertyTypes() {
	console.log("Fetching properties types : ");
	try {
		const result = await http.get(endpoints.PROPERTIES_TYPES);
		return await getSuccessApi<IPropertyTypeDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function createPropertytype(data: ICreatePropertyTypeDto) {
	console.log("Create offers types : ", data);
	try {
		const result = await http.post(endpoints.PROPERTIES_TYPES, data);
		return await getSuccessApi<IPropertyTypeDto>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function updatePropertytype(id: string, data: ICreatePropertyTypeDto) {
	console.log("Update offers types : ", data);
	try {
		const result = await http.put(endpoints.PROPERTIES_TYPES + "/" + id, data);
		return await getSuccessApi<IPropertyTypeDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function deletePropertytype(id: string) {
	console.log("Deleting offers type with id : ", id);
	try {
		const result = await http.delete(`${endpoints.PROPERTIES_TYPES}/${id}`);
		return await getSuccessApi<IPropertyTypeDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}
