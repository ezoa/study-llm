'use server';

import http, { getSuccessApi, getErrorApi } from "@/lib/api/http";
import { endpoints } from "@/lib/api/endpoints";
import { ICreateVisiteur, IVisiteurDto, LoginDto, OtpDto, AuthResponse, LoginResponse } from "@/types/user";

export async function registerVisiteur(visiteur: ICreateVisiteur) {
  console.log("Attempting to register visiteur with data:", JSON.stringify(visiteur, null, 2));
  try {
    const result = await http.post(`${endpoints.VISITEURS_AUTH}/register`, visiteur);
    return await getSuccessApi<AuthResponse>(result);
  } catch (error) {
    console.log("Registration error:", error);
    return await getErrorApi(error);
  }
}

export async function verifyOtpVisiteur(otpData: OtpDto) {
  console.log("Attempting to verify OTP for visiteur:", JSON.stringify(otpData, null, 2));
  try {
    const result = await http.post(`${endpoints.VISITEURS_AUTH}/verify-otp`, otpData);
    return await getSuccessApi<LoginResponse>(result);
  } catch (error) {
    console.log("OTP verification error:", error);
    return await getErrorApi(error);
  }
}

export async function loginVisiteur(loginData: LoginDto) {
  console.log("Attempting to login visiteur with data:", JSON.stringify(loginData, null, 2));
  try {
    const result = await http.post(`${endpoints.VISITEURS_AUTH}/login`, loginData);
    return await getSuccessApi<AuthResponse>(result);
  } catch (error) {
    console.log("Login error:", error);
    return await getErrorApi(error);
  }
}

export async function verifyOtpLoginVisiteur(otpData: OtpDto) {
  console.log("Attempting to verify OTP for login visiteur:", JSON.stringify(otpData, null, 2));
  try {
    const result = await http.post(`${endpoints.VISITEURS_AUTH}/verify-otp`, otpData);
    return await getSuccessApi<LoginResponse>(result);
  } catch (error) {
    console.log("OTP verification error:", error);
    return await getErrorApi(error);
  }
}
