'use server';

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getSuccessApi } from "@/lib/api/http";
import { ICreateOfferDto, ICreateOfferTypeDto, IOfferDto, IOfferTypeDto } from "@/types/offer";


export async function searchOffertypes() {
	console.log("Fetching offers types : ");
	try {
    	const result = await http.get(endpoints.OFFER_TYPES)
		return await  getSuccessApi<IOfferTypeDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function createOffertype(data: ICreateOfferTypeDto) {
	console.log("Create offers types : ",data);
	try {
    	const result = await http.post(endpoints.OFFER_TYPES, data)
		return await  getSuccessApi<IOfferTypeDto>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function updateOffertype(id: string, data: ICreateOfferTypeDto) {
	console.log("Update offers types : ", data);
	try {
    	const result = await http.put(endpoints.OFFER_TYPES+"/"+id, data)
		return await  getSuccessApi<IOfferTypeDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function deleteOffertype(id: string) {
	console.log("Deleting offers type with id : ", id);
	try {
    	const result = await http.delete(`${endpoints.OFFER_TYPES}/${id}`)
		return await  getSuccessApi<IOfferTypeDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}



// ---------------------------------------------------
// ---------------------------------------------------
// -----------------------OFFERS----------------------
// ---------------------------------------------------



export async function searchOffers() {
	console.log("Fetching offers  : ");
	try {
    	const result = await http.get(endpoints.OFFERS)
		return await  getSuccessApi<IOfferDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}



export async function createOffer(data: ICreateOfferDto) {
	console.log("Create offers : ",data);
	try {
    	const result = await http.post(endpoints.OFFERS, data)
		return await  getSuccessApi<IOfferTypeDto>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function updateOffer(id: string, data: ICreateOfferDto) {
	console.log("Update offers : ", data);
	try {
    	const result = await http.put(endpoints.OFFERS+"/"+id, data)
		return await  getSuccessApi<IOfferTypeDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}




export async function deleteOffer(id: string) {
	console.log("Deleting offers  with id : ", id);
	try {
    	const result = await http.delete(`${endpoints.OFFERS}/${id}`)
		return await  getSuccessApi<IOfferDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}









