import {  instanceToPlain, plainToClass } from "class-transformer";
import { PropertyEntity } from "../model/property.model";
import { PropertyDto, PropertyLightDto } from "../dto/response/property.dto";
import { CreatePropertyDto } from "../dto/request/create-property.dto";

export class PropertyMapper {
    
    static toDto(data : PropertyEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(PropertyDto, item);
    }

    static toLightDto(data : PropertyEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(PropertyLightDto, item, {
            excludeExtraneousValues: true
        });
    }


    static toEntity(data : Partial<CreatePropertyDto>) : PropertyEntity {
        const item = instanceToPlain(data);
        return plainToClass(PropertyEntity, item);
    }                                                                                                                                                                                           
    
}
