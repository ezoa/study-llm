export interface ILocationDto {
    id?: number;
    title?: string;
    description?: string;
    parent?: ILocationDto;
    type?: ILocationTypeDto;
    enable?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}


export interface ILocationTypeDto {
    id?: number;
    title?: string;
    description?: string;
    code?: number;
    enable?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
