
import { IUserDto } from "@/types/user";
import { create } from "zustand";

interface UserSessionState {
    sessionState : boolean
    isUserOwner: boolean | null;
    isUserAdminAgency: boolean | null;
    isUserConnected: boolean | null;
    userInfos : IUserDto | null
    setUserConnected: (status : boolean) => void;
    setIsAgencyAdmin: (status : boolean) => void;
    setIsOwner: (status : boolean) => void;
    setUserInfos: (data : IUserDto) => void;

    setSessionChecked: (status : boolean) => void;


}

// Define the store
const useUserSessionStore = create<UserSessionState>((set) => ({
    // State
    sessionState: false,
    
    isUserConnected: null,
    isUserAdminAgency: null,
    isUserOwner: null,

    userInfos: null,

    // Actions
    setUserConnected: (status : boolean) => set((state: { isUserConnected: boolean | null; }) => ({ isUserConnected: status })),
    setIsAgencyAdmin: (status : boolean) => set((state: { isUserAdminAgency: boolean | null; }) => ({ isUserAdminAgency: status })),
    setIsOwner: (status : boolean) => set((state: { isUserOwner: boolean | null; }) => ({ isUserOwner: status })),
    setUserInfos: (data : IUserDto) => set((state: { userInfos: IUserDto | null; }) => ({ userInfos: data })),
    
    setSessionChecked: (status : boolean) => set((state: { sessionState: boolean | null; }) => ({ sessionState: status })),

    
}));

export default useUserSessionStore;
