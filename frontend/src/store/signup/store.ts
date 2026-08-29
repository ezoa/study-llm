import { create } from 'zustand';
import { SignupState, UserType } from './types';

export const useSignupStore = create<SignupState>((set) => ({
  currentStep: 0,
  userType: null,
  formData: {
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
    },
    contactDetails: {
      preferredContact: '',
      languages: [],
      address: '',
    },
    credentials: {
      password: '',
      confirmPassword: '',
    },
  },
  setUserType: (type: UserType) => set({ userType: type }),
  setFormData: (data) =>
    set((state) => ({
      formData: {
        ...state.formData,
        ...data,
      },
    })),
  nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),
  previousStep: () => set((state) => ({ currentStep: state.currentStep - 1 })),
  resetForm: () => 
    set({
      currentStep: 0,
      userType: null,
      formData: {
        personalInfo: {
          fullName: '',
          email: '',
          phone: '',
        },
        contactDetails: {
          preferredContact: '',
          languages: [],
          address: '',
        },
        credentials: {
          password: '',
          confirmPassword: '',
        },
      },
    }),
}));