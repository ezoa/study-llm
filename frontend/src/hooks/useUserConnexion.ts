import { getReToken, isConnected, refreshTokenForMiddleware, isOwner, isAdminAgency, disconnectUser, getUserInfos } from "@/service/user.service";
import useUserSessionStore from "@/store/useUserSessionStore";
import { useCallback, useEffect, useRef, useState } from "react";

export const useUserConnexion = () => {
	const logout = async () => {
		// Optionally call your API to log out
		window.location.href = "/";
	};

	return { logout };
};
