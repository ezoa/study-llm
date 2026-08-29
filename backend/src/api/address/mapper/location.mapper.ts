import {  instanceToPlain, plainToClass } from "class-transformer";
import { LocationEntity } from "../model/location.model";
import { LocationDto } from "../dto/response/location.dto";
import { CreateLocationDto } from "../dto/request/create-location.dto";

export class LocationMapper {
    
    static toDto(data : LocationEntity) : LocationDto {
        const item = instanceToPlain(data);
        return plainToClass(LocationDto, item);
    }

    static toEntity(data : Partial<CreateLocationDto>) : LocationEntity {
        const item = instanceToPlain(data);
        return plainToClass(LocationEntity, item);
    }
    
}
