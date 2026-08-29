// services/user-property.service.ts
import { useApi } from "@/lib/api-client";
import { PropertyFormData } from "@/types/property";
import { useCallback, useState } from "react";
import useAuthStore from "./auth.service";

interface FetchPropertiesParams {
  page: number;
  search?: string;
  propertyType?: string;
  bedrooms?: number;
}

interface PropertiesResponse {
  data: PropertyFormData[];
  total: number;
  totalPages: number;
}

export const useUserPropertyService = () => {
  const api = useApi();
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const fetchUserProperties = useCallback(async (
    params: FetchPropertiesParams
  ): Promise<PropertiesResponse> => {
    if (isLoading) return { data: [], total: 0, totalPages: 0 };
    
    try {
      setIsLoading(true);
      const queryParams = new URLSearchParams();
      
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.search) queryParams.append('search', params.search);
      if (params.propertyType) queryParams.append('propertyType', params.propertyType);
      if (params.bedrooms) queryParams.append('bedrooms', params.bedrooms.toString());

      const response = await api.get<PropertiesResponse>(`/properties/self?${queryParams.toString()}`);
      return response;
    } catch (error) {
      console.error('Error fetching user properties:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [api, isLoading]);

  const deleteProperty = useCallback(async (propertyId: string): Promise<boolean> => {
    if (!propertyId) return false;
    
    try {
      await api.delete(`/properties/${propertyId}`);
      return true;
    } catch (error) {
      console.error('Error deleting property:', error);
      throw error;
    }
  }, [api]);

  return { 
    fetchUserProperties, 
    deleteProperty, 
    isLoading 
  };
};