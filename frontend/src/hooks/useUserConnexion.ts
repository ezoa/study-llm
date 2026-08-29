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
		if (!(await isConnected())) {
			const refreshToken = await getReToken();
			if (refreshToken) {
				await refreshTokenForMiddleware(refreshToken);
			}
		}
		const finalStatus = await isConnected();
		console.log("---- trying to check [AFTER isConnected]");
		if (finalStatus) {
			const userInfos = await getUserInfos();
			if (userInfos) {
				setUserInfos(userInfos);
			}
		}
		setUserConnected(finalStatus);
		
		
		
	};

	const logout = async () => {
		await disconnectUser();
		setUserConnected(false)
		setSessionChecked(false)
		window.location.href= "/"
	};

	const checkIsOwner = async () => {
		setIsOwner(await isOwner());
	};

	const checkIsAgencyAdmin = async () => {
		setIsAgencyAdmin(await isAdminAgency());
	};



	const startandCheckSession = async () => {
		await Promise.all([
			checkConnexionUser(), 
			checkIsOwner(), 
			checkIsAgencyAdmin()
		]);
		setSessionChecked(true)
		
	}

	useEffect(() => {
		
		if (!sessionState) {
			setLoading(true);
			console.log("---- trying to check");
			startandCheckSession();
		}
	}, []);

	useEffect(() => {
		if (sessionState) {
			console.log("---- trying to check sessionState true , "+ isUserConnected);
			setLoading(false);
		} else {
			console.log("---- trying to check sessionState true");
			setLoading(true);
		}

	}, [sessionState])

	return {
		isUserConnected,
		loading,
		isUserOwner,
		userConnected: userInfos,
		isUserAdminAgency,
		logout,
	};
};
