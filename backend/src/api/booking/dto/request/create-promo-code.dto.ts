import { IsNotEmpty, IsString, IsEnum, IsNumber, IsDateString, IsOptional, IsArray, IsMongoId, Min, Max, IsBoolean } from 'class-validator';
import { PromoCodeType } from '../../model/promo-code.model';

export class CreatePromoCodeDto {
  @IsNotEmpty()
  @IsString()
  code: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNotEmpty()
  @IsEnum(PromoCodeType)
  type: PromoCodeType;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  value: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  maxUses?: number;

  @IsNotEmpty()
  @IsDateString()
  validFrom: string;

  @IsNotEmpty()
  @IsDateString()
  validUntil: string;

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
