import { ROUTER } from "@/lib/router";
import { getReToken, isConnected, refreshTokenForMiddleware, isOwner, isAdminAgency, disconnectUser, getUserInfos } from "@/service/user.service";
import useUserSessionStore from "@/store/useUserSessionStore";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export const useUserConnexion = () => {
	const router = useRouter();
	const [loading, setLoading] = useState<boolean>(true);

	// store
	const {
		sessionState,
		isUserOwner,
		isUserAdminAgency,
		isUserConnected,
		userInfos,

		setUserInfos,
		setUserConnected,
		setIsAgencyAdmin,
		setIsOwner,

		setSessionChecked
	} = useUserSessionStore();

	const checkConnexionUser = async () => {
		setLoading(true);
		if (!(await isConnected())) {
			const refreshToken = await getReToken();
			if (refreshToken) {
				await refreshTokenForMiddleware(refreshToken);
			}
		}
		const finalStatus = await isConnected();
		if (finalStatus) {
			const userInfos = await getUserInfos();
			if (userInfos) {
				setUserInfos(userInfos);
			}
		}
		setUserConnected(finalStatus);
		
		
		setLoading(false);
	};

	const logout = async () => {
		await disconnectUser();
		router.replace(ROUTER.HOME);
	};

	const checkIsOwner = async () => {
		setIsOwner(await isOwner());
	};

	const checkIsAgencyAdmin = async () => {
		setIsAgencyAdmin(await isAdminAgency());
	};

	useEffect(() => {
		if (!sessionState) {
			checkConnexionUser(); 
			checkIsOwner(); 
			checkIsAgencyAdmin();
			setSessionChecked(true)
		}
	}, []);

	return {
		isUserConnected,
		loading,
		isUserOwner,
		userConnected: userInfos,
		isUserAdminAgency,
		logout,
	};
};
