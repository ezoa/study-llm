'use server';

import http, { getSuccessApi, getErrorApi } from "@/lib/api/http";
import { endpoints } from "@/lib/api/endpoints";
import { ICreateAgent, IAgentDto, LoginDto, OtpDto, AuthResponse, LoginResponse } from "@/types/user";

export async function registerAgent(agent: ICreateAgent) {
  console.log("Attempting to register agent with data:", JSON.stringify(agent, null, 2));
  try {
    const result = await http.post(`${endpoints.AGENTS_AUTH}/register`, agent);
    return await getSuccessApi<AuthResponse>(result);
  } catch (error) {
    console.log("Registration error:", error);
    return await getErrorApi(error);
  }
}

export async function verifyOtpAgent(otpData: OtpDto) {
  console.log("Attempting to verify OTP for agent:", JSON.stringify(otpData, null, 2));
  try {
    const result = await http.post(`${endpoints.AGENTS_AUTH}/verify-otp`, otpData);
    return await getSuccessApi<LoginResponse>(result);
  } catch (error) {
    console.log("OTP verification error:", error);
    return await getErrorApi(error);
  }
}

export async function loginAgent(loginData: LoginDto) {
  console.log("Attempting to login agent with data:", JSON.stringify(loginData, null, 2));
  try {
    const result = await http.post(`${endpoints.AGENTS_AUTH}/login`, loginData);
    return await getSuccessApi<AuthResponse>(result);
  } catch (error) {
    console.log("Login error:", error);
    return await getErrorApi(error);
  }
}

export async function verifyOtpLoginAgent(otpData: OtpDto) {
  console.log("Attempting to verify OTP for login agent:", JSON.stringify(otpData, null, 2));
  try {
    const result = await http.post(`${endpoints.AGENTS_AUTH}/verify-otp`, otpData);
    return await getSuccessApi<LoginResponse>(result);
  } catch (error) {
    console.log("OTP verification error:", error);
    return await getErrorApi(error);
  }
}
