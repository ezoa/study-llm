
import { create } from "zustand";

import { IUserDto } from "@/types/user";
interface NewUserStoreState {
	user: IUserDto | null;
	add: (data: IUserDto) => void;
	empty: () => void;
}

// Define the store
const useNewUser = create<NewUserStoreState>((set) => ({
	// State
	user: null,
	// Actions
	add: (data: IUserDto) => set(() => ({ user : data})),
	empty: () => set(() => ({ user: null })),
}));

export default useNewUser;
