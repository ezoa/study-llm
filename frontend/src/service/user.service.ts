"use server";

import { endpoints } from "@/lib/api/endpoints";
import http, { APIResponse, callRefreshToken, getErrorApi, getSuccessApi } from "@/lib/api/http";
import { clearUserToken, getUserAccessToken, getUserRefreshToken, setUserToken } from "@/lib/api/session";
import { UserType } from "@/types/enums/user-type.enum";
import { Pager } from "@/types/pager";
import { CreateAdhesionDto, ICreateUser, IToken, IUserDto, IUserSearchDto, LoginDto, OtpDto } from "@/types/user";
import jwt from "jsonwebtoken";

export async function signInUser(user: LoginDto) {
	console.log("Attempting to login user with data:", JSON.stringify(user, null, 2));
	try {
		const result = await http.post(endpoints.LOGIN, user);
		const tokens = await getSuccessApi<IToken>(result);
		await setUserToken(tokens.data!);
		return tokens;
	} catch (error) {
		console.log("error is :: ", error);

		return await getErrorApi(error);
	}
}

export async function signUpUser(user: ICreateUser) {
	console.log("Attempting to create user with data:", JSON.stringify(user, null, 2));
	try {
		const result = await http.post(endpoints.USERS, user);
		const userCreated = await getSuccessApi<IUserDto>(result);
		return userCreated;
	} catch (error) {
		console.log("error is :: ", error);
		return await getErrorApi(error);
	}
}

export async function confirmOtpUser(user: OtpDto) {
	console.log("Attempting to confirm user with data:", JSON.stringify(user, null, 2));
	try {
		const result = await http.post(endpoints.CHECK_OTP, user);
		const tokens = await getSuccessApi<IToken>(result);
		await setUserToken(tokens.data!);
		return tokens;
	} catch (error) {
		console.log("error is :: ", error);

		return await getErrorApi(error);
	}
}

export async function confirmAgencyUser(user: CreateAdhesionDto) {
	console.log("Attempting to rejoin agency for user with data:", JSON.stringify(user, null, 2));
	try {
		const result = await http.post(endpoints.AGENCY_ADHESION, user);
		return await getSuccessApi<Record<string, string>>(result);
	} catch (error) {
		console.log("error is :: ", error);
		return await getErrorApi(error);
	}
}

export async function refreshTokenForMiddleware(retoken: string) {
	try {
		const response = await callRefreshToken(retoken);
		if (response?.accessToken) {
			await setUserToken(response);
		}
		return true;
	} catch (error) {
		console.log("Error from calling refresh endpoint : ", error);
		await clearUserToken();
		return false;
	}
}

export async function disconnectUser() {
	await clearUserToken();
	return {
		shouldRedirtect: true,
	} as APIResponse<unknown>;
}

export async function isConnected() {
	return (await getUserAccessToken()) ? true : false;
}

export async function isOwner() {
	if (await isConnected()) {
		const token = await getUserAccessToken();
		const decoded = jwt.decode(token as string);
		return (decoded as Record<string, string>)["type"] == UserType.AGENT;
	}
	return false;
}

export async function getUserInfos() {
	if (await isConnected()) {
		const token = await getUserAccessToken();
		const decoded = jwt.decode(token as string);
		const record = decoded as Record<string, string>;

		return {
			firstName: record["firstName"],
			lastName: record["lastName"],
			photo: record["photo"],
			id: record["sub"]
		} as IUserDto;
	}
	return null;
}

export async function isAdminAgency() {
	if (await isConnected()) {
		const token = await getUserAccessToken();
		const decoded = jwt.decode(token as string);
		return (decoded as Record<string, boolean>)["isAdminAgency"] as boolean;
	}
	return false;
}

export async function getReToken() {
	const token: string | undefined = await getUserRefreshToken();
	return token;
}

// -----------------------
// -----------------------
// -----------------------

export async function listUsers(data?: IUserSearchDto) {
	console.log("Attempting to fetch users with : ",data);
	try {
		const result = await http.get(endpoints.USERS_LIST ,  {
			params: data
		});
		return await getSuccessApi<Pager<IUserDto>>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function deleteUser(id: string) {
	console.log("Attempting to create agency  : ", id);
	try {
		const result = await http.delete(endpoints.USERS + "/" + id);
		return await getSuccessApi<null>(result);
	} catch (error) {
		return await getErrorApi(error);
	}
}

export async function createClient(user: ICreateUser) {
	console.log("Attempting to create client with data:", JSON.stringify(user, null, 2));
	try {
		const result = await http.post(endpoints.ADMIN_CREATE_CLIENT, user);
		const userCreated = await getSuccessApi<IUserDto>(result);
		return userCreated;
	} catch (error) {
		console.log("error is :: ", error);
		return await getErrorApi(error);
	}
}

export async function createAgent(user: ICreateUser) {
	console.log("Attempting to create agent with data:", JSON.stringify(user, null, 2));
	try {
		const result = await http.post(endpoints.ADMIN_CREATE_AGENT, user);
		const userCreated = await getSuccessApi<IUserDto>(result);
		return userCreated;
	} catch (error) {
		console.log("error is :: ", error);
		return await getErrorApi(error);
	}
}


export async function updateUser(id:string , user: ICreateUser) {
	console.log("Attempting to create agent with data:", JSON.stringify(user, null, 2));
	try {
		const result = await http.put(endpoints.USERS + "/"+id, user);
		const userCreated = await getSuccessApi<IUserDto>(result);
		return userCreated;
	} catch (error) {
		console.log("error is :: ", error);
		return await getErrorApi(error);
	}
}
