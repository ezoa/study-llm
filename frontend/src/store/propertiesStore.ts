// stores/propertiesStore.ts
import { PropertyFormData } from "@/types/property";
import { create } from "zustand";

interface PropertiesStore {
  properties: PropertyFormData[];
  filters: {
    search: string;
    propertyType: string;
    bedrooms: number;
  };
  currentPage: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  setProperties: (properties: PropertyFormData[]) => void;
  setFilters: (filters: any) => void;
  setCurrentPage: (page: number) => void;
  setTotalPages: (total: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const usePropertiesStore = create<PropertiesStore>((set) => ({
  properties: [],
  filters: {
    search: "",
    propertyType: "",
    bedrooms: 0,
  },
  currentPage: 1,
  totalPages: 0,
  isLoading: false,
  error: null,
  setProperties: (properties) => set({ properties }),
  setFilters: (filters) => set({ filters }),
  setCurrentPage: (currentPage) => set({ currentPage }),
  setTotalPages: (totalPages) => set({ totalPages }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));