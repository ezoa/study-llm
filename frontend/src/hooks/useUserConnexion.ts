import { ROUTER } from "@/lib/router";
import { getReToken, isConnected, refreshTokenForMiddleware, isOwner, isAdminAgency, disconnectUser, getUserInfos } from "@/service/user.service";
import { IUserDto } from "@/types/user";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export const useUserConnexion = () => {
	const router = useRouter()
	const [isUserConnected, setIsConnected] = useState<boolean>(false);
	const [userConnected, setUserConnected] = useState<IUserDto | null>(null);
	const [loading, setLoading] = useState<boolean>(true);
	const [isUserOwner, setIsOwner] = useState<boolean>(false);
	const [isUserAdminAgency, setIsAgencyAdmin] = useState<boolean>(false);
	

	const checkConnexionUser = async () => {
		setLoading(true);
		if (!(await isConnected())) {
			const refreshToken = await getReToken();
			if (refreshToken) {
				await refreshTokenForMiddleware(refreshToken)
			}
		}
		const finalStatus = await isConnected()
		if(finalStatus) {
			setUserConnected(await getUserInfos())
		}
		setIsConnected(finalStatus);
		setLoading(false);
	};


	const logout = async () => {
		await disconnectUser()
		router.replace(ROUTER.HOME)
	}

	const checkIsOwner = async () => {
		setIsOwner(await isOwner())
	}

	const checkIsAgencyAdmin = async () => {
		setIsAgencyAdmin(await isAdminAgency())
	}



	useEffect(() => {
		checkConnexionUser();
		checkIsOwner();
		checkIsAgencyAdmin();
	}, []);

	return {
		isUserConnected,
		loading,
		isUserOwner,
		userConnected,
		isUserAdminAgency,
		logout
	};
};
