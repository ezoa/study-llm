// services/favorite.service.ts
import { useApi } from "@/lib/api-client";
import { PropertyFormData } from "@/types/property";
import { useState } from "react";
import useAuthStore from "./auth.service";

export const useFavoriteService = () => {
  const api = useApi();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getFavorites = async (): Promise<PropertyFormData[]> => {
    if (!user?.id) throw new Error("User not authenticated");
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await api.get<PropertyFormData[]>(`/properties/favorite/${user.id}`);
      return response;
    } catch (error) {
      setError("Erreur lors de la récupération des favoris");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (propertyId: string): Promise<void> => {
    if (!user?.id) throw new Error("User not authenticated");

    setLoading(true);
    setError(null);
    
    try {
      await api.delete(`/properties/favorite/${user.id}/${propertyId}`);
    } catch (error) {
      setError("Erreur lors de la suppression du favori");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return { getFavorites, removeFavorite, loading, error };
};