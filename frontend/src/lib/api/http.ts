"use server";

import axios, { AxiosError, AxiosResponse } from "axios";
import { clearUserToken, getFpCookie, getUserAccessToken, getUserRefreshToken, setFpCookie, setUserToken } from "./session";
import { generateFingerprint } from "../fingerprint";
import { IToken } from "@/types/token";

const apiKeyHeader = "Authorization";
const apiFingerPrintHeader = "x-forwarded-fingerprint";
const isProd = process.env.NODE_ENV == "production";
const http = axios.create({
	baseURL: isProd ? process.env.PROD_URL : process.env.BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

http.interceptors.request.use(async (config) => {
	const accToken = await getUserAccessToken();
	if (accToken) {
		if (config.headers) config.headers.set(apiKeyHeader, `Bearer ${accToken}`);
	} else {
		console.log("ready to fetch new accesstokens");

		const refreshToken = await getUserRefreshToken();
		console.log("Execute refresh token with token : ", refreshToken);
		if (refreshToken) {
			try {
				const response = await callRefreshToken(refreshToken);
				if (response?.accessToken) {
					await setUserToken(response);
					if (config.headers) config.headers.set(apiKeyHeader, `Bearer ${response?.accessToken}`);
				}
			} catch (error) {
				console.log("Error from calling refresh endpoint : ", error);
				await clearUserToken();
				//redirect to login
			}
		} else {
			console.log("Ready to redirect ");
			//return redirect('/connexion')
		}
	}
	return config;
});

export const getfpHttp = async (fingerprint : string) => {
	let fp = await getFpCookie();
	if (!fp) {
		await setFpCookie(fingerprint);
		fp = fingerprint
	}
	http.interceptors.request.use(async (config) => {
		config.headers.set(apiFingerPrintHeader, `${fp}`);
		return config;
	});
	return http;
};

export const callRefreshToken = async (token: string): Promise<IToken> => {
	const refreshUrl = `${process.env.BASE_URL}/auth/refresh-token`;
	console.log("Calling refresh endpoint : ", refreshUrl);

	const response = await axios.post(
		refreshUrl,
		{ token },
		{
			headers: {
				"Content-Type": "application/json",
			},
		}
	);
	console.log("refresh status : ", response.status);

	if (response.status !== 201) {
		throw new Error("Failed to refresh token");
	}

	return response.data;
};

export default http;

export type APIResponse<T> = {
	shouldRedirtect?: boolean;
	hasError: boolean;
	errorMessage: string | null;
	error?: any;
	data: T | null;
};

export async function getSuccessApi<T>(response: AxiosResponse): Promise<APIResponse<T>> {
	console.log("Request : ", response.request.url, " ", response.data);
	return {
		data: response.data,
		errorMessage: null,
		hasError: false,
	};
}

export async function getErrorApi(error: any) {
	let erroMessage;
	if (axios.isAxiosError(error)) {
		const axiosError = error as AxiosError;
		console.log(`Error status ${axiosError.status}`);
		if (axiosError.status == 401) {
			return {
				hasError: true,
				error: erroMessage,
				data: null,
				shouldRedirtect: true,
			};
		}
		if (axiosError.response) {
			console.log(`Server response returned  ${axiosError.response}`);
			erroMessage = (axiosError.response.data as any).message;
			if (erroMessage && Array.isArray(erroMessage)) {
				erroMessage = erroMessage.join(" & ");
			}
		}
	}
	return {
		hasError: true,
		error: erroMessage,
		data: null,
	};
}
