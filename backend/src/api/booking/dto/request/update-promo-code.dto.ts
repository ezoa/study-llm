import { IsOptional, IsString, IsEnum, IsNumber, IsDateString, IsArray, IsMongoId, Min, IsBoolean } from 'class-validator';
import { PromoCodeType, PromoCodeStatus } from '../../model/promo-code.model';

export class UpdatePromoCodeDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(PromoCodeType)
  type?: PromoCodeType;

  @IsOptional()
  @IsNumber()
  @Min(0)
  value?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  maxUses?: number;

  @IsOptional()
  @IsDateString()
  validFrom?: string;

  @IsOptional()
  @IsDateString()
  validUntil?: string;

  @IsOptional()
  @IsEnum(PromoCodeStatus)
  status?: PromoCodeStatus;

  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  applicablePublications?: string[];

  @IsOptional()
  @IsArray()
  @IsMongoId({ each: true })
  applicableVisitors?: string[];

  @IsOptional()
  @IsNumber()
  @Min(0)
  minimumBookingValue?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  maximumDiscount?: number;

  @IsOptional()
  @IsBoolean()
  isFirstTimeOnly?: boolean;
}
