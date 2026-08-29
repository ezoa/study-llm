import { Expose, Transform } from 'class-transformer';
import { PromoCodeType } from '../../model/promo-code.model';

export class PromoCodeValidationDto {
  @Expose()
  isValid: boolean;

  @Expose()
  @Transform(({ obj }) => obj.promoCode?._id?.toString())
  promoCodeId: string;

  @Expose()
  @Transform(({ obj }) => obj.promoCode?.name)
  promoCodeName: string;

  @Expose()
  @Transform(({ obj }) => obj.promoCode?.type)
  promoCodeType: PromoCodeType;

  @Expose()
  @Transform(({ obj }) => obj.promoCode?.value)
  promoCodeValue: number;

  @Expose()
  originalAmount: number;

  @Expose()
  discountAmount: number;

  @Expose()
  finalAmount: number;

  @Expose()
  message: string; // Message d'erreur si invalide ou de succès si valide
}
