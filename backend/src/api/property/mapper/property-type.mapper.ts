import {  plainToClass } from "class-transformer";
import { PropertyTypeEntity } from "../model/property-type.model";
import { PropertyTypeDto } from "../dto/response/property-type.dto";

export class PropertyTypeMapper {
    
    static toDto(data : PropertyTypeEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(PropertyTypeDto, item);
    }                                                                                                                                                                                    
    
}
