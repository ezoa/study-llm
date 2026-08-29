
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
	enable: boolean;
	active: boolean;
	lastConnexion?: Date;
	agency: string; // agency id
	userType: string; // AGENT or ADMIN_AGENCY
	isAdmin: boolean;
	experience?: string;
	specializations?: string[];
	createdAt?: Date;
	updatedAt?: Date;
}

export interface IUserSearchDto {
	type?: UserType;
	page: number;
	limit: number;
	sortBy?: string;
	//sortOrder: 'asc' | 'desc';
}
