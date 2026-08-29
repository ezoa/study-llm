import { plainToClass } from "class-transformer";
import { OfferTypeEntity } from "../model/offer-type.model";
import { OfferTypeDto } from "../dto/response/offer-type.dto";

export class OfferTypeMapper {
    static toDto(data: OfferTypeEntity): OfferTypeDto {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(OfferTypeDto, item);
    }
}