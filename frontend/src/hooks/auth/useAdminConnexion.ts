import { ROUTER } from "@/lib/router";
import { getReToken, isConnected, refreshTokenForMiddleware, disconnectAdmin, getAdminInfos } from "@/service/admin.service";
import { IAdminDto } from "@/types/admin";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export const useAdminConnexion = () => {
	const router = useRouter()
	const [isAdminConnected, setIsConnected] = useState<boolean>(false);
	const [adminConnected, setAdminConnected] = useState<IAdminDto | null>(null);
	const [loading, setLoading] = useState<boolean>(true);
	

	const checkConnexionAdmin = async () => {
		setLoading(true);
		if (!(await isConnected())) {
			const refreshToken = await getReToken();
			if (refreshToken) {
				await refreshTokenForMiddleware(refreshToken)
			}
		}
		const finalStatus = await isConnected()
		if(finalStatus) {
			setAdminConnected(await getAdminInfos())
		}
		setIsConnected(await isConnected());
		setLoading(false);
	};


	const logout = async () => {
		await disconnectAdmin()
		router.replace(ROUTER.HOME)
	}

	useEffect(() => {
		checkConnexionAdmin();
	
	}, []);

	return {
		isAdminConnected,
		loading,
		logout,
		adminConnected
	};
};
