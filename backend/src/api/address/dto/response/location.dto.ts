import { LocationTypeDto } from "./location-type.dto";

export class LocationDto {
    id!: number;
    title!: string;
    description: string;
    parent: LocationDto;
    type: LocationTypeDto;
    enable: boolean;
    createdAt: Date;
    updatedAt: Date;
}