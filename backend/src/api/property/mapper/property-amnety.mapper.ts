import {  plainToClass } from "class-transformer";
import { PropertyAmnetyEntity } from "../model/property-amnety.model";
import { PropertyAmnetyDto } from "../dto/response/property-amnety.dto";

export class PropertyAmnetyMapper {
    
    static toDto(data : PropertyAmnetyEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(PropertyAmnetyDto, item);
    }                                                                                                                                                                                    
    
}
