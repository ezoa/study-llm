
import { create } from "zustand";

interface ZoneSearchStoreState {
	isDisplayed: boolean | null;
	openPage: () => void;
	closePage: () => void;
}

// Define the store
const useZoneSearch = create<ZoneSearchStoreState>((set) => ({
	// State
	isDisplayed: null,
	// Actions
	openPage: () => set((state: { isDisplayed: boolean | null; }) => ({ isDisplayed: true })),
	closePage: () => set((state: { isDisplayed: boolean | null; }) => ({ isDisplayed: false })),
}));

export default useZoneSearch;
