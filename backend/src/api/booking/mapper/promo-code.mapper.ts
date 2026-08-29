import { plainToClass } from 'class-transformer';
import { PromoCodeEntity } from '../model/promo-code.model';
import { PromoCodeDto } from '../dto/response/promo-code.dto';
import { PromoCodeValidationDto } from '../dto/response/promo-code-validation.dto';

export class PromoCodeMapper {
  static toDto(data: PromoCodeEntity): PromoCodeDto {
    return plainToClass(PromoCodeDto, data, { excludeExtraneousValues: true });
  }

  static toDtoList(data: PromoCodeEntity[]): PromoCodeDto[] {
    return data.map(item => this.toDto(item));
  }

  static toValidationDto(data: any): PromoCodeValidationDto {
    return plainToClass(PromoCodeValidationDto, data, { excludeExtraneousValues: true });
  }
}
