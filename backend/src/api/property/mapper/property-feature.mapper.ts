import {  plainToClass } from "class-transformer";
import { PropertyFeatureEntity } from "../model/property-feature.model";
import { PropertyFeatureDto } from "../dto/response/property-feature.dto";

export class PropertyFeatureMapper {
    
    static toDto(data : PropertyFeatureEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(PropertyFeatureDto, item);
    }                                                                                                                                                                                    
    
}
