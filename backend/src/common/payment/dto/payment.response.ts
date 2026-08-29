import { InitiateResponse } from "./initiate.response";

export interface PaymentResponse {
    status:  string;
    message: string;
    data:    InitiateResponse;
    meta:    Meta;
}



export interface Meta {
    authorization: Authorization;
}

export interface Authorization {
    mode:         string;
    redirect_url: string;
}