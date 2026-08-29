'use server';

import { endpoints } from "@/lib/api/endpoints";
import http, { APIResponse, callRefreshToken, getErrorApi, getSuccessApi } from "@/lib/api/http";
import { clearAdminToken, getAdminAccessToken, getAdminRefreshToken, setAdminToken } from "@/lib/api/session";
import {IAdminDto, ICreateAdmin, IToken, LoginAdminDto } from "@/types/admin";
import jwt from "jsonwebtoken";


export async function signInAdmin(user: LoginAdminDto) {
	console.log("Attempting to login user with data:", JSON.stringify(user, null, 2));
	try {
		const result = await http.post(endpoints.ADMIN_LOGIN, user);
		const tokens = await getSuccessApi<IToken>(result);
		await setAdminToken(tokens.data!);
		return tokens;
	} catch (error) {
		console.log("error is :: ", error);

		return await getErrorApi(error);
	}
}




export async function getAdmins() {
	console.log("Attempting to fetch agencies for :");
	try {
		const result = await http.get(endpoints.ADMINS);
		return await getSuccessApi<IAdminDto[]>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}




export async function creatAdmin(data: ICreateAdmin) {
	console.log("Attempting to create agency  : ", data);
	try {
		const result = await http.post(endpoints.ADMINS, data);
		return await getSuccessApi<IAdminDto>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}


export async function updateAdmin(id:string , data: ICreateAdmin) {
	console.log("Attempting to update agency  : ", data);
	try {
		const result = await http.put(endpoints.ADMINS+ "/"+ id, data);
		return await getSuccessApi<IAdminDto>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}


export async function deleteAdmin(id : string) {
	console.log("Attempting to create agency  : ", id);
	try {
		const result = await http.delete(endpoints.ADMINS+ "/"+ id);
		return await getSuccessApi<IAdminDto>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}


export async function refreshTokenForMiddleware(retoken: string) {
	try {
		const response = await callRefreshToken(retoken);
		if (response?.accessToken) {
			await setAdminToken(response);
		}
		return true
	} catch (error) {
		console.log("Error from calling refresh endpoint : ", error);
		await clearAdminToken();
		return false
	}
}


export async function disconnectAdmin() {
	await clearAdminToken();
	return {
		shouldRedirtect: true
	} as APIResponse<any>
}



export async function isConnected() {
	return await getAdminAccessToken() ? true : false
}

export async function getAdminInfos() {
	if (await isConnected()) {
		const token = await getAdminAccessToken();
		const decoded = jwt.decode(token as string);
		const record = decoded as Record<string, string>;

		return {
			firstName: record["firstName"],
			lastName: record["lastName"],
			email : record["email"],
		} as IAdminDto;
	}
	return null;
}

export async function getReToken() {
	const token: string | undefined = await getAdminRefreshToken();
	return token;
}
