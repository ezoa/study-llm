import { useApi } from "@/lib/api-client";

interface PropertyFilters {
  listingType?: string;
  propertyType?: string;
  priceRange?: [number, number];
  bedrooms?: number;
  bathrooms?: number;
  location?: string;
  squareFootage?: [number, number];
  yearBuilt?: string;
  status?: string;
  search?: string;
}

export const useFeaturedPropertyService = () => {
  const api = useApi();

  const fetchProperties = async (filters?: PropertyFilters) => {
    try {
      let queryParams = new URLSearchParams();

      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== '') {
            queryParams.append(key, String(value));
          }
        });
      }

      const response = await api.get(`/properties?${queryParams.toString()}`);
      return response;
    } catch (error) {
      console.error('Error fetching properties:', error);
      throw error;
    }
  };

  return { fetchProperties };
};