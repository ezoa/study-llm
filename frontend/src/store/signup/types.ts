export type UserType = 'consumer' | 'agent' | 'promoter' | 'agency';

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
}

export interface ProfessionalInfo {
  licenseNumber?: string;
  yearsExperience?: string;
  expertise?: string;
}

export interface ContactDetails {
  preferredContact: string;
  languages: string[];
  address: string;
}

export interface Portfolio {
  experience: string;
  portfolioUrl: string;
  socialMedia: string;
}

export interface Credentials {
  password: string;
  confirmPassword: string;
}

export interface SignupState {
  currentStep: number;
  userType: UserType | null;
  formData: {
    personalInfo: PersonalInfo;
    professionalInfo?: ProfessionalInfo;
    contactDetails: ContactDetails;
    portfolio?: Portfolio;
    credentials: Credentials;
  };
  setUserType: (type: UserType) => void;
  setFormData: (data: Partial<SignupState['formData']>) => void;
  nextStep: () => void;
  previousStep: () => void;
  resetForm: () => void;
}