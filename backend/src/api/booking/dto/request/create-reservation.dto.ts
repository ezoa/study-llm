import { IsMongoId, IsNotEmpty, IsDateString, IsOptional, IsString, IsEnum } from 'class-validator';
import { BookingStatus } from '../../model/booking.model';

export class CreateReservationDto {
  @IsNotEmpty()
  @IsMongoId()
  publication: string;

  @IsNotEmpty()
  @IsDateString()
  startDate: string;

  @IsNotEmpty()
  @IsDateString()
  endDate: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;
}
