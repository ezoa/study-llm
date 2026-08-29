'use server';

import { endpoints } from "@/lib/api/endpoints";
import http, { APIResponse, getErrorApi, getSuccessApi } from "@/lib/api/http";

export interface CreateAgentRegistrationDto {
    // Step 1: Agent Base Information
    firstName: string;
    lastName: string;
    email: string;
    contact: string;
    password: string;
    confirmPassword: string;
    acceptTerms: boolean;

    // Step 2: Agency Information
    agencyType: 'AGENCY' | 'PROMOTION' | 'EXISTING';
    agencyName?: string;
    agencyAddress?: string;
    agencyPhone?: string;
    agencyEmail?: string;
    promotionCompany?: string;
    experience?: string;
    existingAgencyId?: string;
    specializations?: string[];
}

export async function registerAgent(data: CreateAgentRegistrationDto): Promise<APIResponse<any>> {
    console.log("Attempting to register agent with data:", JSON.stringify(data, null, 2));
    try {
        const result = await http.post(endpoints.AGENT_REGISTRATION, data);
        return await getSuccessApi(result);
    } catch (error) {
        console.log("Registration error:", error);
        const apiError = await getErrorApi(error);
        // Always return errorMessage as string|null
        return {
            ...apiError,
            errorMessage: typeof apiError.error === 'string' ? apiError.error : (Array.isArray(apiError.error) ? apiError.error.join(' & ') : 'Unknown error'),
        };
    }
} 