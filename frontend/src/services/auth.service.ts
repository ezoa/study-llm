// services/auth.service.ts
import apiClient from "@/lib/api-client";
import { AuthResponse, User } from "@/types/auth";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import Cookies from 'js-cookie';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  login: (contact: string, password: string) => Promise<void>;
  logout: () => void;
  fetchUserProfile: (contact_: string) => Promise<void>;
  refreshAccessToken: () => Promise<string | null>;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,

      login: async (contact: string, password: string) => {
        console.log("🚀 Tentative de connexion avec:", { contact });

        try {
          console.log("📡 Envoi de la requête login...");
          const response = await apiClient.post<AuthResponse>("/auth/login", {
            contact,
            password,
          });

          const data = response.data;

          console.log("✅ Réponse login reçue:", {
            accessToken: data.accessToken ? "✓ présent" : "✗ absent",
            refreshToken: data.refreshToken ? "✓ présent" : "✗ absent",
          });

          // Stocker les tokens à la fois dans localStorage et cookies
          localStorage.setItem("accessToken", data.accessToken);
          localStorage.setItem("refreshToken", data.refreshToken);
          
          // Stocker dans les cookies pour le middleware
          Cookies.set('accessToken', data.accessToken, { expires: 7, path: '/' });
          Cookies.set('refreshToken', data.refreshToken, { expires: 30, path: '/' });

          set({
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
            isAuthenticated: true,
          });

          console.log("💾 Tokens stockés, état mis à jour");

          await get().fetchUserProfile(contact);
        } catch (error) {
          console.error("❌ Erreur lors de la connexion:", error);
          throw error;
        }
      },

      fetchUserProfile: async (contact_: string) => {
        console.log("📡 Récupération de la liste des utilisateurs...");

        try {
          const response = await apiClient.get<User[]>("/users");
          const users = response.data;
          console.log("📋 Liste des utilisateurs reçue:", users);

          const currentUser = users.find((user) => user.contact === contact_);

          if (currentUser) {
            set({ user: currentUser });
            console.log("✅ Profil utilisateur mis à jour dans le store");
          } else {
            console.error("❌ Utilisateur non trouvé dans la liste");
            throw new Error(
              "Impossible de récupérer les informations utilisateur"
            );
          }
        } catch (error) {
          console.error("❌ Erreur lors de la récupération du profil:", error);
          throw error;
        }
      },

      refreshAccessToken: async () => {
        const { refreshToken } = get();
        if (!refreshToken) return null;
        
        try {
          const response = await apiClient.post<{accessToken: string}>('/auth/refresh', {
            refreshToken
          });
          
          const newAccessToken = response.data.accessToken;
          
          // Mettre à jour le token dans le store et les cookies
          set({ accessToken: newAccessToken });
          localStorage.setItem("accessToken", newAccessToken);
          Cookies.set('accessToken', newAccessToken, { expires: 7, path: '/' });
          
          return newAccessToken;
        } catch (error) {
          console.error("❌ Échec du rafraîchissement du token:", error);
          // Si le refresh échoue, déconnecter l'utilisateur
          get().logout();
          return null;
        }
      },

      logout: () => {
        console.log("🚪 Déconnexion...");
        
        // Supprimer les tokens du localStorage et des cookies
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        Cookies.remove('accessToken', { path: '/' });
        Cookies.remove('refreshToken', { path: '/' });
        
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        });
        console.log("✅ Utilisateur déconnecté, store réinitialisé");
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuthStore;