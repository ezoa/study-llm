import {  plainToClass } from "class-transformer";
import { PropertyDto } from "../dto/response/property.dto";
import { PropertyFeatureEntity } from "../model/property-feature.model";

export class PropertyFeatureMapper {
    
    static toDto(data : PropertyFeatureEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(PropertyDto, item);
    }                                                                                                                                                                                    
    
}
