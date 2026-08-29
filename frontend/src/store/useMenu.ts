
import { create } from "zustand";

interface MenuStoreState {
	isDisplayed: boolean | null;
	openMenu: () => void;
	closeMenu: () => void;
}

// Define the store
const useMenu = create<MenuStoreState>((set) => ({
	// State
	isDisplayed: null,
	// Actions
	openMenu: () => set((state: { isDisplayed: boolean | null; }) => ({ isDisplayed: true })),
	closeMenu: () => set((state: { isDisplayed: boolean | null; }) => ({ isDisplayed: false })),
}));

export default useMenu;
