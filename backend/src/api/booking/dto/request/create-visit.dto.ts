import { IsMongoId, IsNotEmpty, IsDateString, IsOptional, IsString, IsEnum } from 'class-validator';
import { BookingStatus } from '../../model/booking.model';

export class CreateVisitDto {
  @IsNotEmpty()
  @IsMongoId()
  publication: string;

  @IsNotEmpty()
  @IsDateString()
  date: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;
}
