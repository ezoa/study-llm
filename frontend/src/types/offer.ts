import { IUserDto } from "./user";

export interface IOfferTypeDto {
    id: string;
    title: string;
    discountPercent?: number;
    monthAggregate?: number;
    enable: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface ICreateOfferTypeDto {
    title: string;
    discountPercent?: number;
    monthAggregate?: number;
}





export interface IOfferDto {
    id: string;
    title: string;
    propertyNumber: number;
    durationValidityDays: number;
    description: string;
    price: number;
    cooldownPeriodInDays: number;
    hideAnnounceOnPlanTermination: boolean;
    enable: boolean;
    createdAt: Date;
    updatedAt: Date;
}




export interface ICreateOfferDto {
    title: string;
    propertyNumber?: number;
    durationValidityDays?: number;
    cooldownPeriodInDays?: number;
    description?: string;
    hideAnnounceOnPlanTermination?: boolean;
    price: number;
}




export interface ISubscriptionDto {
    id?: string;
    offer: Record<string, string>;
    propertyNumberCounter: number;
    durationDaysCounter: number;
    status: string;
    userInfo: IUserDto;
    transactionId: string;
    enable?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}
