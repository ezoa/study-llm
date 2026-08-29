import { Expose, Transform } from 'class-transformer';
import { PromoCodeType, PromoCodeStatus } from '../../model/promo-code.model';

export class PromoCodeDto {
  @Expose()
  @Transform(({ obj }) => obj._id?.toString())
  id: string;

  @Expose()
  code: string;

  @Expose()
  name: string;

  @Expose()
  description: string;

  @Expose()
  type: PromoCodeType;

  @Expose()
  value: number;

  @Expose()
  maxUses: number;

  @Expose()
  currentUses: number;

  @Expose()
  validFrom: Date;

  @Expose()
  validUntil: Date;

  @Expose()
  status: PromoCodeStatus;

  @Expose()
  @Transform(({ obj }) => obj.applicablePublications?.map(id => id.toString()))
  applicablePublications: string[];

  @Expose()
  @Transform(({ obj }) => obj.applicableVisitors?.map(id => id.toString()))
  applicableVisitors: string[];

  @Expose()
  minimumBookingValue: number;

  @Expose()
  maximumDiscount: number;

  @Expose()
  isFirstTimeOnly: boolean;

  @Expose()
  createdBy: string;

  @Expose()
  activatedAt: Date;

  @Expose()
  deactivatedAt: Date;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
