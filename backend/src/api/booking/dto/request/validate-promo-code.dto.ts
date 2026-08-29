import { IsNotEmpty, IsString, IsNumber, IsMongoId, Min } from 'class-validator';

export class ValidatePromoCodeDto {
  @IsNotEmpty()
  @IsString()
  code: string;

  @IsNotEmpty()
  @IsMongoId()
  publication: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  bookingAmount: number; // Montant de la réservation pour calculer la réduction
}
