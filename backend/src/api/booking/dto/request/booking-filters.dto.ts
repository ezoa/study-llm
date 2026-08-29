import { IsOptional, IsEnum, IsDateString, IsMongoId } from 'class-validator';
import { BookingType, BookingStatus } from '../../model/booking.model';

export class BookingFiltersDto {
  @IsOptional()
  @IsEnum(BookingType)
  type?: BookingType;

  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;

  @IsOptional()
  @IsMongoId()
  publication?: string;

  @IsOptional()
  @IsMongoId()
  visitor?: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsDateString()
  date?: string;
}
