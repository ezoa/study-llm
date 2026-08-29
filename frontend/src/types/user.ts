import { IAgency } from "./agency";
import { UserType } from "./enums/user-type.enum";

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

export interface ICreateAgencyAdminDto {
	firstName?: string;
	lastName?: string;
	contact?: string;
	email?: string;
	password?: string;
	confirmPassword?: string;

	// Agency fields
	title?: string;
	description?: string;
	agencyContact?: string;
	agencyEmail?: string;
	establismentDate?: number;
}

export interface ICreateUser {
	firstName: string;
	lastName: string;
	contact: string;
	email?: string;
	password: string;
}

export interface IToken {
	accessToken: string;
	refreshToken: string;
	ttl: number;
	ttlRefresh: number;
}

export interface IUserDto {
	id: string;
	firstName: string;
	lastName: string;
	email?: string;
	contact: string;
	photo: string;
	enable: boolean;
	lastConnexion?: Date;
	createdAt: Date;
	updatedAt: Date;
}


export interface IAgentDto {
	id: string;
	firstName: string;
	lastName: string;
	email?: string;
	contact: string;
	userType: string;
	agency?: IAgency;
	photo: string;
	agencyStatus: string;
	enable: boolean;
	lastConnexion?: Date;
	createdAt: Date;
	updatedAt: Date;
}

export interface IUserSearchDto {
	type?: UserType;
	page: number;
	limit: number;
	sortBy?: string;
	//sortOrder: 'asc' | 'desc';
}
