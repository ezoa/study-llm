import {  plainToClass } from "class-transformer";
import { PropertyFavoriteEntity } from "../model/property-favorite.model";
import { PropertyFavoriteDto } from "../dto/response/property-favorite.dto";

export class PropertyFavoriteMapper {
    
    static toDto(data : PropertyFavoriteEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(PropertyFavoriteDto, item);
    }                                                                                                                                                                                    
    
}
