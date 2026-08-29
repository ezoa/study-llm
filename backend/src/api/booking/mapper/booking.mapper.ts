import { plainToClass } from 'class-transformer';
import { BookingEntity } from '../model/booking.model';
import { BookingDto } from '../dto/response/booking.dto';
import { BookingWithDetailsDto } from '../dto/response/booking-with-details.dto';

export class BookingMapper {
  static toDto(data: BookingEntity): BookingDto {
    return plainToClass(BookingDto, data, { excludeExtraneousValues: true });
  }

  static toDtoWithDetails(data: BookingEntity): BookingWithDetailsDto {
    return plainToClass(BookingWithDetailsDto, data, { excludeExtraneousValues: true });
  }

  static toDtoList(data: BookingEntity[]): BookingDto[] {
    return data.map(item => this.toDto(item));
  }

  static toDtoWithDetailsList(data: BookingEntity[]): BookingWithDetailsDto[] {
    return data.map(item => this.toDtoWithDetails(item));
  }
}
