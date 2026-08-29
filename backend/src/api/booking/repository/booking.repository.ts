import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { BookingDocument, BookingEntity, BookingType, BookingStatus } from '../model/booking.model';
import { CreateReservationDto } from '../dto/request/create-reservation.dto';
import { CreateVisitDto } from '../dto/request/create-visit.dto';
import { UpdateBookingDto } from '../dto/request/update-booking.dto';
import { BookingFiltersDto } from '../dto/request/booking-filters.dto';

@Injectable()
export class BookingRepository {
  constructor(
    @InjectModel(BookingEntity.name) private readonly bookingModel: Model<BookingDocument>,
  ) {}

  async createReservation(createReservationDto: CreateReservationDto, visitorId: string): Promise<BookingDocument> {
    const booking = new this.bookingModel({
      type: BookingType.RESERVATION,
      visitor: new Types.ObjectId(visitorId),
      publication: new Types.ObjectId(createReservationDto.publication),
      status: createReservationDto.status || BookingStatus.PENDING,
      startDate: new Date(createReservationDto.startDate),
      endDate: new Date(createReservationDto.endDate),
      notes: createReservationDto.notes,
    });
    return await booking.save();
  }

  async createVisit(createVisitDto: CreateVisitDto, visitorId: string): Promise<BookingDocument> {
    const booking = new this.bookingModel({
      type: BookingType.VISIT,
      visitor: new Types.ObjectId(visitorId),
      publication: new Types.ObjectId(createVisitDto.publication),
      status: createVisitDto.status || BookingStatus.PENDING,
      startDate: new Date(createVisitDto.date),
      endDate: new Date(createVisitDto.date),
      date: new Date(createVisitDto.date),
      notes: createVisitDto.notes,
    });
    return await booking.save();
  }

  async findById(id: string): Promise<BookingDocument | null> {
    return await this.bookingModel.findById(id);
  }

  async findByIdWithDetails(id: string): Promise<BookingDocument | null> {
    return await this.bookingModel
      .findById(id)
      .populate('visitor', 'nom prenoms email phone')
      .populate('publication');
  }

  async findByVisitor(visitorId: string, page: number = 1, limit: number = 10): Promise<BookingDocument[]> {
    const skip = (page - 1) * limit;
    return await this.bookingModel
      .find({ visitor: new Types.ObjectId(visitorId) })
      .populate('visitor', 'nom prenoms email phone')
      .populate('publication')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }

  async findByPublication(publicationId: string, page: number = 1, limit: number = 10): Promise<BookingDocument[]> {
    const skip = (page - 1) * limit;
    return await this.bookingModel
      .find({ publication: new Types.ObjectId(publicationId) })
      .populate('visitor', 'nom prenoms email phone')
      .populate('publication')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }

  async findByFilters(filters: BookingFiltersDto, page: number = 1, limit: number = 10): Promise<BookingDocument[]> {
    const skip = (page - 1) * limit;
    const query: any = {};

    if (filters.type) query.type = filters.type;
    if (filters.status) query.status = filters.status;
    if (filters.publication) query.publication = new Types.ObjectId(filters.publication);
    if (filters.visitor) query.visitor = new Types.ObjectId(filters.visitor);
    if (filters.startDate) query.startDate = { $gte: new Date(filters.startDate) };
    if (filters.endDate) query.endDate = { $lte: new Date(filters.endDate) };
    if (filters.date) query.date = { $gte: new Date(filters.date), $lt: new Date(new Date(filters.date).getTime() + 24 * 60 * 60 * 1000) };

    return await this.bookingModel
      .find(query)
      .populate('visitor', 'nom prenoms email phone')
      .populate('publication')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }

  async update(id: string, updateBookingDto: UpdateBookingDto): Promise<BookingDocument | null> {
    const updateData: any = { ...updateBookingDto };
    
    if (updateBookingDto.startDate) updateData.startDate = new Date(updateBookingDto.startDate);
    if (updateBookingDto.endDate) updateData.endDate = new Date(updateBookingDto.endDate);
    if (updateBookingDto.date) updateData.date = new Date(updateBookingDto.date);

    // Mettre à jour les timestamps selon le statut
    if (updateBookingDto.status === BookingStatus.CONFIRMED) {
      updateData.confirmedAt = new Date();
    } else if (updateBookingDto.status === BookingStatus.CANCELLED) {
      updateData.cancelledAt = new Date();
    } else if (updateBookingDto.status === BookingStatus.COMPLETED) {
      updateData.completedAt = new Date();
    }

    return await this.bookingModel.findByIdAndUpdate(id, updateData, { new: true });
  }

  async delete(id: string): Promise<void> {
    await this.bookingModel.findByIdAndDelete(id);
  }

  async countByVisitor(visitorId: string): Promise<number> {
    return await this.bookingModel.countDocuments({ visitor: new Types.ObjectId(visitorId) });
  }

  async countByPublication(publicationId: string): Promise<number> {
    return await this.bookingModel.countDocuments({ publication: new Types.ObjectId(publicationId) });
  }

  async countByStatus(status: BookingStatus): Promise<number> {
    return await this.bookingModel.countDocuments({ status });
  }

  async countByType(type: BookingType): Promise<number> {
    return await this.bookingModel.countDocuments({ type });
  }

  async checkAvailability(publicationId: string, startDate: Date, endDate: Date, excludeId?: string): Promise<boolean> {
    const query: any = {
      publication: new Types.ObjectId(publicationId),
      status: { $nin: [BookingStatus.CANCELLED, BookingStatus.REJECTED] },
      $or: [
        {
          startDate: { $lt: endDate },
          endDate: { $gt: startDate }
        }
      ]
    };

    if (excludeId) {
      query._id = { $ne: new Types.ObjectId(excludeId) };
    }

    const conflictingBookings = await this.bookingModel.countDocuments(query);
    return conflictingBookings === 0;
  }

  async getStats(): Promise<any> {
    const stats = await this.bookingModel.aggregate([
      {
        $group: {
          _id: null,
          totalBookings: { $sum: 1 },
          totalReservations: {
            $sum: { $cond: [{ $eq: ['$type', BookingType.RESERVATION] }, 1, 0] }
          },
          totalVisits: {
            $sum: { $cond: [{ $eq: ['$type', BookingType.VISIT] }, 1, 0] }
          },
          pendingBookings: {
            $sum: { $cond: [{ $eq: ['$status', BookingStatus.PENDING] }, 1, 0] }
          },
          confirmedBookings: {
            $sum: { $cond: [{ $eq: ['$status', BookingStatus.CONFIRMED] }, 1, 0] }
          },
          completedBookings: {
            $sum: { $cond: [{ $eq: ['$status', BookingStatus.COMPLETED] }, 1, 0] }
          },
          cancelledBookings: {
            $sum: { $cond: [{ $eq: ['$status', BookingStatus.CANCELLED] }, 1, 0] }
          }
        }
      }
    ]);

    return stats[0] || {
      totalBookings: 0,
      totalReservations: 0,
      totalVisits: 0,
      pendingBookings: 0,
      confirmedBookings: 0,
      completedBookings: 0,
      cancelledBookings: 0
    };
  }
}
