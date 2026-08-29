
import { create } from "zustand";

interface LieuArretsStoreState {
	isDisplayed: boolean | null;
	openLogin: () => void;
	closeLogin: () => void;
}

// Define the store
const useLoginModal = create<LieuArretsStoreState>((set) => ({
	// State
	isDisplayed: null,
	// Actions
	openLogin: () => set((state: { isDisplayed: boolean | null; }) => ({ isDisplayed: true })),
	closeLogin: () => set((state: { isDisplayed: boolean | null; }) => ({ isDisplayed: false })),
}));

export default useLoginModal;
