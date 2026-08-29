import { IAgency } from "./agency";



export interface LoginDto {
    contact?: string;
    password?: string;
}


export interface OtpDto {
    contact?: string;
    otp?: string;
}


export interface CreateAdhesionDto {
    agency?: string;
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
    photo: boolean;
    agencyStatus: string;
    enable: boolean;
    lastConnexion?: Date;
    createdAt: Date;
    updatedAt: Date;
}
