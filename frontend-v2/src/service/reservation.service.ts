
"use server";

import { endpoints } from "@/lib/api/endpoints";
import http, { getErrorApi, getSuccessApi } from "@/lib/api/http";
import { CreateReservation, RedirectPayment } from "@/types/reservation";


export async function createReservation(data: CreateReservation) {
    console.log("Creating reservation : ", data);
    try {
        const result = await http.post(endpoints.RESERVATION, data)
        return await  getSuccessApi<RedirectPayment>(result);
    } catch (error) {
        return await getErrorApi(error);
    }
}





