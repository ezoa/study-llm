
import { Lieu } from "@/types/lieu";
import { create } from "zustand";

interface ZoneSearchSelectStoreState {
	selectedLieu: Lieu | null;
	select: (data: Lieu) => void;
	remove: () => void;
}

// Define the store
const useZoneSearchSelect = create<ZoneSearchSelectStoreState>((set) => ({
	// State
	selectedLieu: null,
	// Actions
	select: (data: Lieu) => set((state: { selectedLieu: Lieu | null; }) => ({ selectedLieu: data })),
	remove: () => set((state: { selectedLieu: Lieu | null; }) => ({ selectedLieu: null })),
}));

export default useZoneSearchSelect;
