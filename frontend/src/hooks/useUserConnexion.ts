import { getReToken, isConnected, refreshTokenForMiddleware, isOwner, isAdminAgency, disconnectUser, getUserInfos } from "@/service/user.service";
import useUserSessionStore from "@/store/useUserSessionStore";
import { useCallback, useEffect, useRef, useState } from "react";

export const useUserConnexion = () => {
	const [loading, setLoading] = useState<boolean>(true);

	// Destructure everything we need from the store in one go
	const { sessionState, isUserOwner, isUserAdminAgency, isUserConnected, userInfos, setUserInfos, setUserConnected, setIsAgencyAdmin, setIsOwner, setSessionChecked } =
		useUserSessionStore();

	const checkConnexionUser = useCallback(async () => {
		// Try to use existing connection or refresh token if needed
		if (!(await isConnected())) {
			const refreshToken = await getReToken();
			if (refreshToken) {
				await refreshTokenForMiddleware(refreshToken);
			}
		}

		const isUserConnected = await isConnected();

		if (isUserConnected) {
			const userData = await getUserInfos();
			if (userData) {
				setUserInfos(userData);
			}
		}

		setUserConnected(isUserConnected);
	}, [setUserInfos, setUserConnected]);

	const logout = useCallback(async () => {
		await disconnectUser();
		setUserConnected(false);
		setSessionChecked(false);
		window.location.href = "/";
	}, [setUserConnected, setSessionChecked]);

	// Check if user is owner
	const checkIsOwner = useCallback(async () => {
		setIsOwner(await isOwner());
	}, [setIsOwner]);

	// Check if user is admin agency
	const checkIsAgencyAdmin = useCallback(async () => {
		setIsAgencyAdmin(await isAdminAgency());
	}, [setIsAgencyAdmin]);

	// Initialize all session checks in parallel
	const startAndCheckSession = useCallback(async () => {
		try {
			await Promise.all([checkConnexionUser(), checkIsOwner(), checkIsAgencyAdmin()]);
			setSessionChecked(true);
		} catch (error) {
			console.error("Session check failed:", error);
			// Optional: Add error handling logic here
		}
	}, [checkConnexionUser, checkIsOwner, checkIsAgencyAdmin, setSessionChecked]);

	// Effect to initialize session check when not yet done
	useEffect(() => {
		if (!sessionState) {
			setLoading(true);
			startAndCheckSession();
		}
	}, [sessionState, startAndCheckSession]);

	// Effect to update loading state based on session state
	useEffect(() => {
		setLoading(!sessionState);
	}, [sessionState]);

	return {
		isUserConnected,
		loading,
		isUserOwner,
		userConnected: userInfos,
		isUserAdminAgency,
		logout,
	};
};
