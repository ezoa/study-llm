import {  plainToClass } from "class-transformer";
import { OfferEntity } from "../model/offer.model";
import { OfferDto } from "../dto/response/offer.dto";

export class OfferMapper {
    
    static toDto(data : OfferEntity) : any {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(OfferDto, item);
    }                                                                                                                                                                                    
    
}
