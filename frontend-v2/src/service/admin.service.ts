"use server";

import { endpoints } from "@/lib/api/endpoints";
import http, { APIResponse, getErrorApi, getSuccessApi } from "@/lib/api/http";
import { clearAdminToken, getAdminAccessToken, setAdminToken } from "@/lib/api/session";
import {IToken, LoginAdminDto } from "@/types/admin";

export async function signInUser(user: LoginAdminDto) {
	console.log("Attempting to login user with data:", JSON.stringify(user, null, 2));
	try {
		const result = await http.post(endpoints.LOGIN, user);
		const tokens = await getSuccessApi<IToken>(result);
		await setAdminToken(tokens.data!);
		return tokens;
	} catch (error) {
		console.log("error is :: ", error);

		return await getErrorApi(error);
	}
}





export async function disconnectUser() {
	await clearAdminToken();
	return {
		shouldRedirtect: true
	} as APIResponse<any>
}



export async function isConnected() {
	return await getAdminAccessToken() ? true : false
}