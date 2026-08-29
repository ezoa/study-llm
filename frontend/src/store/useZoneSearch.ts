
import { create } from "zustand";

interface ZoneSearchStoreState {
	isDisplayed: boolean | null;
	isMapDisplayed: boolean | null;
	openPage: () => void;
	closePage: () => void;
	toggleMap: () => void;
	
}

// Define the store
const useZoneSearch = create<ZoneSearchStoreState>((set) => ({
	// State
	isDisplayed: null,
	isMapDisplayed: null,
	// Actions
	openPage: () => set((state: { isDisplayed: boolean | null; }) => ({ isDisplayed: true })),
	closePage: () => set((state: { isDisplayed: boolean | null; }) => ({ isDisplayed: false })),
	toggleMap: () => set((state: { isMapDisplayed: boolean | null; }) => ({ isMapDisplayed: !state.isMapDisplayed, isDisplayed: false })),
}));

export default useZoneSearch;
