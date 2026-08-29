import { JWT } from "next-auth/jwt";

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    accessToken?: string;
    refreshToken?: string;
  }
}

export enum UserType {
  USER = 'USER',
  AGENT = 'AGENT'
}

export interface Agency {
  id?: number;
  title: string;
  description: string;
  email: string;
  contact: string;
  establismentDate: Date;
}

export interface SignUpFormData {
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  password: string;
  userType: UserType;
  agency?: Agency;
  existingAgencyId?: number;
}


// types/auth.ts
// export type UserType = 'USER' | 'AGENT';

export type Agency_ ={
  id: number;
  title: string;
  description: string;
  email: string;
  contact: string;
  isActive: boolean;
  enable: boolean;
  establismentDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  userType: UserType;
  agency: Agency_ | null;
  adminAgency: boolean | null;
  enable: boolean;
  lastConnexion: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  ttl: number;
}