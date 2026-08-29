import { IAgency } from "./agency";



export interface LoginAdminDto {
    email?: string;
    password?: string;
}



export interface ICreateUser {
    firstName: string;
    lastName: string;
    contact: string;
    email?: string;
    password: string;
  }
  
export interface IToken {
    accessToken : string
    refreshToken : string
    ttl : number
    ttlRefresh : number
}



export interface IUserDto {
    id: string;
    firstName: string;
    lastName: string;
    email?: string;
    contact: string;
    userType: string;
    agency?: IAgency;
    adminAgency: boolean;
    agencyStatus: string;
    enable: boolean;
    lastConnexion?: Date;
    createdAt: Date;
    updatedAt: Date;
}
