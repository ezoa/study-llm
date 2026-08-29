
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
	openMenu: () => set(() => ({ isDisplayed: true })),
	closeMenu: () => set(() => ({ isDisplayed: false })),
}));

export default useMenu;
