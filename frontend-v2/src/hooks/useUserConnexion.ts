import { getReToken, isConnected, refreshTokenForMiddleware, isOwner, isAdminAgency } from "@/service/user.service";
import { useCallback, useEffect, useRef, useState } from "react";

export const useUserConnexion = () => {
	const [isUserConnected, setIsConnected] = useState<boolean>(false);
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
		setIsConnected(await isConnected());
		setLoading(false);
	};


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
		isUserAdminAgency
	};
};
