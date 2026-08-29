export interface IAdministrateur {
    id?: string;
    lastName?: string;
    firstName?: string;
    msisdn?: string;
    password?: string;
    email?: string;
    tempOtp?: string;

    enable?: boolean;
    roles?: IRole[];
    dob?: Date;
    lastConnection?: Date;
    createdAt?: Date;
    updatedAt?: Date;
}


export interface IRole {
    id?: string;
    label?: string;
    description?: string;
    enable?: boolean;
    permissions?: string[];
    createdAt?: Date;
    updatedAt?: Date;
}
