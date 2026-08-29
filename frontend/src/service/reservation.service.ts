
'use server';

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getSuccessApi } from "@/lib/api/http";
import { Pager } from "@/types/pager";
import { CreateReservation, IReservationSearchDto, RedirectPayment, ReservationDto } from "@/types/reservation";


export async function createReservation(data: CreateReservation) {
    console.log("Creating reservation : ", data);
    try {
        const result = await http.post(endpoints.RESERVATION, data)
        return await  getSuccessApi<RedirectPayment>(result);
    } catch (error) {
        return await getErrorApi(error);
    }
}




export async function listReservations(data?: IReservationSearchDto) {
    console.log("Attempting to fetch reservations for admin with : ", data);
    try {
        const result = await http.get(endpoints.ADMIN_LIST_RESERVATION, {
            params: data,
        });
        return await getSuccessApi<Pager<ReservationDto>>(result);
    } catch (error) {
        return await getErrorApi(error);
    }
}


export async function deleteResrevation(id: string) {
    console.log("Attempting to create agency  : ", id);
    try {
        const result = await http.delete(endpoints.VISITE + "/" + id);
        return await getSuccessApi<null>(result);
    } catch (error) {
        return await getErrorApi(error);
    }
}
