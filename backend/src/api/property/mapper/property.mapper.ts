import {  instanceToPlain, plainToClass } from "class-transformer";
import { PropertyEntity } from "../model/property.model";
import { PropertyDto } from "../dto/response/property.dto";
import { CreatePropertyDto } from "../dto/request/create-property.dto";

export class PropertyMapper {
    
    static toDto(data : PropertyEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(PropertyDto, item);
    }


    static toEntity(data : Partial<CreatePropertyDto>) : PropertyEntity {
        const item = instanceToPlain(data);
        return plainToClass(PropertyEntity, item);
    }                                                                                                                                                                                           
    
}
