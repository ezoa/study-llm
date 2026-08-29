// store/visitsStore.ts
import { Visit } from "@/types/property";
import { create } from "zustand";

interface VisitFilters {
  status: string;
  // Ajoutez d'autres filtres si nécessaire
}

interface VisitsStore {
  visits: Visit[];
  filters: VisitFilters;
  currentPage: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;

  // Actions
  setVisits: (visits: Visit[]) => void;
  setFilters: (filters: VisitFilters) => void;
  setCurrentPage: (page: number) => void;
  setTotalPages: (total: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useVisitsStore = create<VisitsStore>((set) => ({
  visits: [],
  filters: {
    status: "all",
  },
  currentPage: 1,
  totalPages: 1,
  isLoading: false,
  error: null,

  setVisits: (visits) => set({ visits }),
  setFilters: (filters) => set({ filters }),
  setCurrentPage: (page) => set({ currentPage: page }),
  setTotalPages: (total) => set({ totalPages: total }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
}));
