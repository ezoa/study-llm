// lib/api-client.ts

import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from "axios";
import toast from "react-hot-toast";
import useAuthStore from "@/services/auth.service";

const Logger = {
  debug: (message: string, data?: any) => {
    if (process.env.NODE_ENV === "development") {
      console.log(`🔍 DEBUG: ${message}`, data || "");
    }
  },
  error: (message: string, error?: any) => {
    console.error(`❌ ERROR: ${message}`, error || "");
    // toast.error(message, { duration: 4000 });
  },
  warn: (message: string, data?: any) => {
    console.warn(`⚠️ WARN: ${message}`, data || "");
    // toast.error(message, { duration: 3000 });
  },
};

interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
}

class ApiClient {
  private static instance: AxiosInstance;
  private static isRefreshing = false;

  public static getInstance(): AxiosInstance {
    if (!this.instance) {
      Logger.debug("🚀 Initializing API Client...");

      this.instance = axios.create({
        baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://baracah.ddns.net:8080/api/v1",
        timeout: 10000,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      this.setupInterceptors();
    }

    return this.instance;
  }

  private static async handleLogout() {
    // Récupérer la fonction logout du store
    const logout = useAuthStore.getState().logout;

    // Supprimer les tokens du localStorage
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    // Déconnecter l'utilisateur via le store
    logout();

    // Afficher le message de déconnexion
    toast.error("Session expirée. Vous avez été déconnecté.", {
      duration: 5000,
      position: "top-center",
    });

    // Rediriger vers la page d'accueil avec remplacement de l'historique
    window.location.replace("/");
  }

  private static setupInterceptors() {
    // Request Interceptor
    this.instance.interceptors.request.use(
      async (config) => {
        try {
          const accessToken = localStorage.getItem("accessToken");
          
          if (accessToken) {
            config.headers = axios.AxiosHeaders.from(config.headers || {});
            config.headers.set("Authorization", `Bearer ${accessToken}`);
          }
        } catch (error) {
          Logger.error("❌ Erreur lors de la préparation de la requête", error);
        }

        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response Interceptor
    this.instance.interceptors.response.use(
      (response) => response,
      async (error: AxiosError<ApiError>) => {
        // Vérifier si l'erreur est une erreur 401
        if (error.response?.status === 401) {
          // Ne pas tenter de rafraîchir le token, déconnecter directement
          await this.handleLogout();
          
          // Rejeter la promesse pour interrompre la chaîne des then()
          return Promise.reject(new Error("Session expirée"));
        }

        // Pour les autres erreurs, les gérer normalement
        const message = error.response?.data?.message || "Une erreur est survenue";
        Logger.error(message, error);
        return Promise.reject(error);
      }
    );
  }
}

const apiClient = ApiClient.getInstance();

export default apiClient;

export function useApi() {
  return {
    get: <T>(url: string, config: AxiosRequestConfig = {}) => {
      return apiClient.get<T>(url, config).then(response => response.data);
    },
    post: <T>(url: string, data?: any, config: AxiosRequestConfig = {}) => {
      return apiClient.post<T>(url, data, config).then(response => response.data);
    },
    put: <T>(url: string, data?: any, config: AxiosRequestConfig = {}) => {
      return apiClient.put<T>(url, data, config).then(response => response.data);
    },
    delete: <T>(url: string, config = {}) => {
      return apiClient.delete<T>(url, config).then(response => response.data);
    },
    patch: <T>(url: string, data?: any, config = {}) => {
      return apiClient.patch<T>(url, data, config).then(response => response.data);
    },
  };
}