"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { ROUTER } from "@/lib/router";
import { IAgencyCreationParamsPage } from "@/types/agency";
import { fromBase64Unicode } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import useUserSessionStore from "@/store/useUserSessionStore";
import jwt from "jsonwebtoken";
import { IToken, ITokenPayload } from "@/types/token";
import { IUserDto } from "@/types/user";


interface GoogleLoginResponse {
	type: 'GOOGLE_LOGIN_SUCCESS' | 'GOOGLE_LOGIN_ERROR';
	tokens?: IToken;
	user?: ITokenPayload;
	message?: string;
}

export const useGoogleConnexion = () => {
	const popupRef = useRef<Window | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const { setUser } = useUserSessionStore();
	const searchParams = useSearchParams();
	const router = useRouter();

	// Fonction utilitaire pour vérifier de manière sécurisée si la fenêtre est fermée
	const isPopupClosed = (): boolean => {
		try {
			return !popupRef.current || popupRef.current.closed;
		} catch (error) {
			// En cas d'erreur COOP, on considère que la fenêtre est fermée
			console.warn('Erreur COOP lors de la vérification de la fenêtre popup:', error);
			return true;
		}
	};

	// Fonction utilitaire pour fermer la fenêtre popup de manière sécurisée
	const closePopup = () => {
		try {
			if (popupRef.current && !popupRef.current.closed) {
				popupRef.current.close();
			}
		} catch (error) {
			console.warn('Erreur COOP lors de la fermeture de la fenêtre popup:', error);
		}
	};

	const gePassedQueries = (): IAgencyCreationParamsPage | null => {
		const searchQuery = searchParams.get("q");
		if (searchQuery) {
			const base64Data: IAgencyCreationParamsPage = JSON.parse(fromBase64Unicode(searchQuery));
			return base64Data;
		}
		return null;
	};


	// Fonction pour sauvegarder les tokens côté client
	const saveTokensClientSide = async (tokens: IToken) => {
		try {
			console.log('Sauvegarde des tokens côté client:', { accessToken: tokens.accessToken.substring(0, 20) + '...', ttl: tokens.ttl });

			// Sauvegarder les tokens dans les cookies côté client
			document.cookie = `access_token=${tokens.accessToken}; path=/; max-age=${tokens.ttl}; secure=${process.env.NODE_ENV === 'production'}; samesite=strict`;
			document.cookie = `refresh_token=${tokens.refreshToken}; path=/; max-age=${tokens.ttlRefresh}; secure=${process.env.NODE_ENV === 'production'}; samesite=strict`;

			// Attendre un peu pour s'assurer que les cookies sont bien sauvegardés
			await new Promise(resolve => setTimeout(resolve, 50));

			// Décoder le token pour obtenir les informations utilisateur
			const decodedToken = jwt.decode(tokens.accessToken) as ITokenPayload;
			console.log('Token décodé:', decodedToken);

			if (decodedToken) {
				setUser(decodedToken as IUserDto);
				return decodedToken;
			} else {
				throw new Error('Impossible de décoder le token JWT');
			}
		} catch (error) {
			console.error('Erreur lors de la sauvegarde des tokens:', error);
			throw error;
		}
	};


	// Fonction pour gérer la redirection après connexion
	const handleSuccessfulLogin = (userData: ITokenPayload) => {
		console.log('Connexion Google réussie, données utilisateur:', userData);
		toast.success('Connexion Google réussie !');

		// Fermer la fenêtre popup si elle est encore ouverte
		closePopup();
		
		// Vérifier s'il y a des paramètres de requête passés
		const passedQueries = gePassedQueries();
		if (passedQueries) {
			// Rediriger vers l'application d'agence si des paramètres sont passés
			router.push(ROUTER.AGENCY_APP(passedQueries.mode));
		} else {
			// Rediriger vers la page utilisateur par défaut
			router.push(ROUTER.USER_HOME);
		}
	};

	// Fonction pour gérer les erreurs
	const handleLoginError = (message: string) => {
		toast.error(message || 'Erreur lors de la connexion Google');
		// Fermer la fenêtre popup si elle est encore ouverte
		closePopup();
	};


	const openGoogleLogin = () => {
		const googleLoginUrl = process.env.NEXT_PUBLIC_GOOGLE_API;

		try {
			// Open Google login in a new popup window
			popupRef.current = window.open(googleLoginUrl, '_blank', 'width=500,height=600,scrollbars=yes,resizable=yes');

			if (!popupRef.current) {
				toast.error('Impossible d\'ouvrir la fenêtre de connexion. Vérifiez que les popups ne sont pas bloqués.');
				setIsLoading(false);
				return;
			}

			// Vérifier périodiquement si la fenêtre est fermée
			const checkClosed = setInterval(() => {
				if (isPopupClosed()) {
					clearInterval(checkClosed);
					setIsLoading(false);

					// Si la fenêtre se ferme sans message de succès, on peut vérifier l'état de connexion
					// ou laisser l'utilisateur réessayer
					console.log('Fenêtre Google fermée');
				}
			}, 1000);
		} catch (error) {
			console.error('Erreur lors de l\'ouverture de la fenêtre popup:', error);
			toast.error('Erreur lors de l\'ouverture de la fenêtre de connexion');
			setIsLoading(false);
		}
	};

	// Écouter les messages de la fenêtre popup
	useEffect(() => {
		const handleMessage = async (event: MessageEvent) => {
			// Vérifier l'origine du message pour la sécurité
			const baseUrl = process.env.BASE_URL  || 'http://localhost:3000';
			if (event.origin !== baseUrl) {
				console.warn('Message reçu d\'une origine non autorisée:', event.origin);
				return;
			}

			const data = event.data as GoogleLoginResponse;

			if (!data || !data.type) {
				return;
			}

			try {
				if (data.type === 'GOOGLE_LOGIN_SUCCESS') {
					console.log('Message de succès reçu:', data);

					if (data.tokens) {
						// Sauvegarder les tokens
						const userData = await saveTokensClientSide(data.tokens);
						if (userData) {
							handleSuccessfulLogin(userData);
						} else {
							throw new Error('Impossible de récupérer les données utilisateur depuis les tokens');
						}
					} else if (data.user) {
						// Si on reçoit directement les données utilisateur (cas où les tokens sont déjà sauvegardés côté serveur)
						console.log('Données utilisateur reçues directement:', data.user);
						setUser(data.user as IUserDto);
						handleSuccessfulLogin(data.user);
					} else {
						throw new Error('Données de connexion manquantes - ni tokens ni données utilisateur reçus');
					}
				} else if (data.type === 'GOOGLE_LOGIN_ERROR') {
					console.error('Erreur de connexion Google reçue:', data.message);
					handleLoginError(data.message || 'Erreur lors de la connexion Google');
				}
			} catch (error) {
				console.error('Erreur lors du traitement de la connexion Google:', error);
				handleLoginError('Erreur lors du traitement de la connexion');
			} finally {
				setIsLoading(false);
			}
		};

		window.addEventListener('message', handleMessage);

		return () => {
			window.removeEventListener('message', handleMessage);
		};
	}, [setUser]);

	// Nettoyer les références lors du démontage
	useEffect(() => {
		return () => {
			closePopup();
		};
	}, []);

	return { openGoogleLogin, isLoading, isPopupOpen: !isPopupClosed() };
}; 