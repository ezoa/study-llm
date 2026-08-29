import { Expose, Transform, Type } from 'class-transformer';
import { BookingType, BookingStatus } from '../../model/booking.model';

export class BookingDto {
  @Expose()
  @Transform(({ obj }) => obj._id?.toString())
  id: string;

  @Expose()
  type: BookingType;

  @Expose()
  @Transform(({ obj }) => obj.visitor?.toString())
  visitor: string;

  @Expose()
  @Transform(({ obj }) => obj.publication?.toString())
  publication: string;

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
