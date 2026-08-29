import { Property } from "./property";
import { IUserDto } from "./user";

export interface CreateVisite {
    propertyId: string;
    wishDate: Date;
    description?: string;
}

export interface UpdateVisite {
    wishDate: Date;
    description?: string;
}

export interface VisiteDto {
    id: string;
    wishDate: Date;
    description: string;
    property: Property;
    status: string;
    userInfo: IUserDto;
    enable: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface IVisiteSearchDto {
    date?: Date;
    status?: string;
    page: number;
    limit: number;
    sortBy?: string;
    user?: string;
    userIsVisitor?: boolean
    //sortOrder: 'asc' | 'desc';
}