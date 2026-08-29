import {  plainToClass } from "class-transformer";
import { PropertyDto } from "../dto/response/property.dto";
import { PropertyAmnetyEntity } from "../model/property-amnety.model";

export class PropertyAmnetyMapper {
    
    static toDto(data : PropertyAmnetyEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(PropertyDto, item);
    }                                                                                                                                                                                    
    
}
