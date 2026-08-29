import { create } from "zustand";
import { Reservation } from "@/types/reservation";

interface ReservationsState {
  reservations: Reservation[];
  filters: Record<string, any>;
  currentPage: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;

  // Actions
  setReservations: (reservations: Reservation[]) => void;
  setFilters: (filters: Record<string, any>) => void;
  setCurrentPage: (page: number) => void;
  setTotalPages: (pages: number) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useReservationsStore = create<ReservationsState>((set) => ({
  reservations: [],
  filters: {},
  currentPage: 1,
  totalPages: 0,
  isLoading: false,
  error: null,

  setReservations: (reservations) => set({ reservations }),
  setFilters: (filters) => set({ filters }),
  setCurrentPage: (currentPage) => set({ currentPage }),
  setTotalPages: (totalPages) => set({ totalPages }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
