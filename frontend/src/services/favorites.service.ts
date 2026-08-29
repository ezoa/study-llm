// services/favorites.service.ts
import { useApi } from "@/lib/api-client";
import useAuthStore from "./auth.service";

export const useFavoriteService = () => {
  const api = useApi();
  const { user } = useAuthStore();

  const addToFavorites = async (propertyId: string) => {
    try {
      if (!user?.id) throw new Error("User not authenticated");
      await api.put(`/properties/favorite/${propertyId}`);
    } catch (error) {
      console.error('Error adding to favorites:', error);
      throw error;
    }
  };

  const removeFromFavorites = async (propertyId: string) => {
    try {
      if (!user?.id) throw new Error("User not authenticated");
      await api.delete(`/properties/favorite/${propertyId}`);
    } catch (error) {
      console.error('Error removing from favorites:', error);
      throw error;
    }
  };

  return { addToFavorites, removeFromFavorites };
};