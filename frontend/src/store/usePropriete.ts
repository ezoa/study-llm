
import { create } from "zustand";

import { Property } from "@/types/property";
interface ProprieteStoreState {
	propriete: Property | null;
	add: (data: Property) => void;
	empty: () => void;
}

// Define the store
const usePropriete = create<ProprieteStoreState>((set) => ({
	// State
	propriete: null,
	// Actions
	add: (data: Property) => set((state: { propriete: Property | null; }) => ({ propriete : data})),
	empty: () => set((state: { propriete: Property | null; }) => ({ propriete: null })),
}));

export default usePropriete;
