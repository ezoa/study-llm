import { plainToClass } from "class-transformer";
import { PromoCodeEntity } from "../model/promocode.model";
import { PromoCodeDto } from "../dto/response/promocode.dto";

export class PromoCodeMapper {
    
    static toDto(data: PromoCodeEntity): PromoCodeDto {
        const item = JSON.parse(JSON.stringify(data));  
        return plainToClass(PromoCodeDto, item);
    }
    
    static toEntity(dto: PromoCodeDto): PromoCodeEntity {
        return plainToClass(PromoCodeEntity, dto);
    }
}
