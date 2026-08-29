// WARNING: This file is server-only. Do not import in client components.
// lib/auth.js - Core authentication functions
import { IToken } from "@/types/user";
import { cookies } from "next/headers";

// Store token in an HTTP-only cookie (secure method)
export async function setUserToken(token: IToken) {
	(await cookies()).set("access_token", token.accessToken, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "strict",
		maxAge: token.ttl,
	});

	(await cookies()).set("refresh_token", token.refreshToken, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "strict",
		maxAge: token.ttlRefresh,
	});
}

// Store token in an HTTP-only cookie (secure method)
export async function setAdminToken(token: IToken) {
	(await cookies()).set("ad_access_token", token.accessToken, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "strict",
		maxAge: token.ttl,
	});

	(await cookies()).set("ad_refresh_token", token.refreshToken, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "strict",
		maxAge: token.ttlRefresh,
	});
}

// Get token from cookies for server components/api routes
export async function getFpCookie() {
	return (await cookies()).get("finger_p")?.value;
}
export async function setFpCookie(fp: string) {
	(await cookies()).set("finger_p", fp, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "strict",
		maxAge: 2 * 24 * 60 * 60,
	});
}
export async function getUserAccessToken() {
	return (await cookies()).get("access_token")?.value;
}

export async function getUserRefreshToken() {
	return (await cookies()).get("refresh_token")?.value;
}

// Get token from cookies for server components/api routes
export async function getAdminAccessToken() {
	return (await cookies()).get("ad_access_token")?.value;
}

export async function getAdminRefreshToken() {
	return (await cookies()).get("ad_refresh_token")?.value;
}

// Clear token on logout
export async function clearUserToken() {
	(await cookies()).delete("access_token");
	(await cookies()).delete("refresh_token");
}

// Clear token on logout
export async function clearAdminToken() {
	(await cookies()).delete("ad_access_token");
	(await cookies()).delete("ad_refresh_token");
}
