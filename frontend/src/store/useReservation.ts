
import { create } from "zustand";

import { CreateReservation } from "@/types/reservation";
interface ReservationStoreState {
	reservation: CreateReservation | null;
	add: (data: CreateReservation) => void;
	empty: () => void;
}

// Define the store
const useReservation = create<ReservationStoreState>((set) => ({
	// State
	reservation: null,
	// Actions
	add: (data: CreateReservation) => set((state: { reservation: CreateReservation | null; }) => ({ reservation : data})),
	empty: () => set((state: { reservation: CreateReservation | null; }) => ({ reservation: null })),
}));

export default useReservation;
