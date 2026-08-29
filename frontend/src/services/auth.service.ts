// services/auth.service.ts
import apiClient from "@/lib/api-client"; // Import directement apiClient au lieu de useApi
import { AuthResponse, User } from "@/types/auth";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  login: (contact: string, password: string) => Promise<void>;
  logout: () => void;
  fetchUserProfile: (contact_: string) => Promise<void>;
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

          localStorage.setItem("accessToken", data.accessToken);
          localStorage.setItem("refreshToken", data.refreshToken);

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

      logout: () => {
        console.log("🚪 Déconnexion...");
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
