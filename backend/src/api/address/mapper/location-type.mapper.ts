import {  instanceToPlain, plainToClass } from "class-transformer";
import { LocationTypeEntity } from "../model/location-type.model";
import { LocationTypeDto } from "../dto/response/location-type.dto";
import { CreateLocationTypeDto } from "../dto/request/create-location-type.dto";

export class LocationTypeMapper {
    
    static toDto(data : LocationTypeEntity) : LocationTypeDto {
        const item = instanceToPlain(data);
        return plainToClass(LocationTypeDto, item);
    }

    static toEntity(data : Partial<CreateLocationTypeDto>) : LocationTypeEntity {
        const item = instanceToPlain(data);
        return plainToClass(LocationTypeEntity, item);
    }
    
}
