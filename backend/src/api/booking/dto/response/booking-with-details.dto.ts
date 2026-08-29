import { Expose, Transform, Type } from 'class-transformer';
import { BookingType, BookingStatus } from '../../model/booking.model';
import { PublicationDto } from '../../../publication/dto/response/publication.dto';

export class VisitorLightDto {
  @Expose()
  @Transform(({ obj }) => obj._id?.toString())
  id: string;

  @Expose()
  nom: string;

  @Expose()
  prenoms: string;

  @Expose()
  email: string;

  @Expose()
  phone: string;
}

export class BookingWithDetailsDto {
  @Expose()
  @Transform(({ obj }) => obj._id?.toString())
  id: string;

  @Expose()
  type: BookingType;

  @Expose()
  @Type(() => VisitorLightDto)
  visitor: VisitorLightDto;

  @Expose()
  @Type(() => PublicationDto)
  publication: PublicationDto;

  @Expose()
  status: BookingStatus;

  @Expose()
  startDate: Date;

  @Expose()
  endDate: Date;

  @Expose()
  date: Date;

  @Expose()
  notes: string;

  @Expose()
  agentNotes: string;

  @Expose()
  confirmedAt: Date;

  @Expose()
  cancelledAt: Date;

  @Expose()
  completedAt: Date;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
