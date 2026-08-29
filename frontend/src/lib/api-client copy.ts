import axios, { AxiosError, AxiosInstance } from "axios";
import { Session } from "next-auth";
import { getSession, signOut } from "next-auth/react";

interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
}

class ApiClient {
  private static instance: AxiosInstance;
  private static isRefreshing = false;
  private static refreshSubscribers: ((token: string) => void)[] = [];

  public static getInstance(): AxiosInstance {
    if (!this.instance) {
      this.instance = axios.create({
        baseURL: "http://baracah.ddns.net:8080/api/v1",
        headers: {
          "Content-Type": "application/json",
        },
      });

      this.setupInterceptors();
    }

    return this.instance;
  }

  private static setupInterceptors() {
    this.instance.interceptors.request.use(
      async (config) => {
        const session = (await getSession()) as Session | null;
        if (session?.accessToken) {
          console.log("======> Access token:", session.accessToken);

          config.headers.Authorization = `Bearer ${session.accessToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    this.instance.interceptors.response.use(
      (response) => response,
      async (error: AxiosError<ApiError>) => {
        const originalRequest = error.config;

        if (error.response?.status === 401) {
          if (!this.isRefreshing) {
            this.isRefreshing = true;

            try {
              const session = (await getSession()) as Session | null;
              const response = await this.instance.post("/auth/refresh", {
                refresh_token: session?.refreshToken,
              });

              if (response.data.access_token) {
                this.onRefreshSuccess(response.data.access_token);

                if (originalRequest) {
                  originalRequest.headers.Authorization = `Bearer ${response.data.access_token}`;
                  return this.instance(originalRequest);
                }
              }
            } catch (refreshError) {
              this.onRefreshFailure(refreshError as Error);
              this.handleAuthError();
            } finally {
              this.isRefreshing = false;
            }
          }

          if (originalRequest) {
            return new Promise((resolve) => {
              this.refreshSubscribers.push((token: string) => {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                resolve(this.instance(originalRequest));
              });
            });
          }
        }

        this.handleError(error);
        return Promise.reject(error);
      }
    );
  }

  private static onRefreshSuccess(token: string) {
    this.refreshSubscribers.forEach((callback) => callback(token));
    this.refreshSubscribers = [];
  }

  private static onRefreshFailure(error: Error) {
    this.refreshSubscribers = [];
    console.error("Token refresh failed:", error);
  }

  private static async handleAuthError() {
    await signOut({ redirect: true, callbackUrl: "/auth/login" });
  }

  private static handleError(error: AxiosError<ApiError>) {
    const message = error.response?.data?.message || "Une erreur est survenue";

    switch (error.response?.status) {
      case 400:
        // toast.error(message);
        break;
      case 401:
        // toast.error('Session expirée. Veuillez vous reconnecter.');
        break;
      case 403:
        // toast.error('Accès non autorisé');
        break;
      case 404:
        // toast.error('Ressource non trouvée');
        break;
      case 422:
        // toast.error('Données invalides');
        break;
      case 500:
        // toast.error('Erreur serveur');
        break;
      default:
        // toast.error('Une erreur est survenue');
        break;
    }
  }
}

const apiClient = ApiClient.getInstance();
export default apiClient;

export function useApi() {
  return {
    get: <T>(url: string, config = {}) =>
      apiClient.get<T>(url, config).then((response) => response.data),
    post: <T>(url: string, data?: any, config = {}) =>
      apiClient.post<T>(url, data, config).then((response) => response.data),
    put: <T>(url: string, data?: any, config = {}) =>
      apiClient.put<T>(url, data, config).then((response) => response.data),
    delete: <T>(url: string, config = {}) =>
      apiClient.delete<T>(url, config).then((response) => response.data),
    patch: <T>(url: string, data?: any, config = {}) =>
      apiClient.patch<T>(url, data, config).then((response) => response.data),
  };
}
