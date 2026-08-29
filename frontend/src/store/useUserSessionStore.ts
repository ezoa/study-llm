import { IUserDto } from "@/types/user";
import { create } from "zustand";

interface UserSessionState {
  user: IUserDto | null;
  setUser: (user: IUserDto | null) => void;
}

const useUserSessionStore = create<UserSessionState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));

export default useUserSessionStore;
