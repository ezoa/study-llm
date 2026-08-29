import { Injectable, Logger, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { BookingRepository } from '../repository/booking.repository';
import { BookingMapper } from '../mapper/booking.mapper';
import { CreateReservationDto } from '../dto/request/create-reservation.dto';
import { CreateVisitDto } from '../dto/request/create-visit.dto';
import { UpdateBookingDto } from '../dto/request/update-booking.dto';
import { BookingFiltersDto } from '../dto/request/booking-filters.dto';
import { BookingDto } from '../dto/response/booking.dto';
import { BookingWithDetailsDto } from '../dto/response/booking-with-details.dto';
import { BookingType, BookingStatus } from '../model/booking.model';

import { PublicationFinderService } from '../../publication/service/publication-finder.service';

@Injectable()
export class BookingService {
  private readonly logger = new Logger(BookingService.name);

  constructor(
    private readonly bookingRepository: BookingRepository,
    private readonly publicationFinderService: PublicationFinderService,
  ) {}

  async createReservation(createReservationDto: CreateReservationDto, visitorId: string): Promise<BookingDto> {
    // Vérifier si la publication existe
    await this.publicationFinderService.findOne(createReservationDto.publication);

    // Vérifier les dates
    const startDate = new Date(createReservationDto.startDate);
    const endDate = new Date(createReservationDto.endDate);

    if (startDate >= endDate) {
      throw new BadRequestException('La date de début doit être antérieure à la date de fin');
    }

    if (startDate < new Date()) {
      throw new BadRequestException('La date de début ne peut pas être dans le passé');
    }

    // Vérifier la disponibilité
    const isAvailable = await this.bookingRepository.checkAvailability(
      createReservationDto.publication,
      startDate,
      endDate
    );

    if (!isAvailable) {
      throw new ConflictException('La publication n\'est pas disponible pour ces dates');
    }

    // Créer la réservation
    const booking = await this.bookingRepository.createReservation(createReservationDto, visitorId);
    
    this.logger.log(`Reservation created for visitor ${visitorId} and publication ${createReservationDto.publication}`);
    
    return BookingMapper.toDto(booking);
  }

  async createVisit(createVisitDto: CreateVisitDto, visitorId: string): Promise<BookingDto> {
    // Vérifier si la publication existe
    await this.publicationFinderService.findOne(createVisitDto.publication);

    // Vérifier la date
    const visitDate = new Date(createVisitDto.date);

    if (visitDate < new Date()) {
      throw new BadRequestException('La date de visite ne peut pas être dans le passé');
    }

    // Vérifier la disponibilité pour la visite
    const isAvailable = await this.bookingRepository.checkAvailability(
      createVisitDto.publication,
      visitDate,
      visitDate
    );

    if (!isAvailable) {
      throw new ConflictException('La publication n\'est pas disponible pour cette date de visite');
    }

    // Créer la visite
    const booking = await this.bookingRepository.createVisit(createVisitDto, visitorId);
    
    this.logger.log(`Visit created for visitor ${visitorId} and publication ${createVisitDto.publication}`);
    
    return BookingMapper.toDto(booking);
  }

  async findById(id: string): Promise<BookingWithDetailsDto> {
    const booking = await this.bookingRepository.findByIdWithDetails(id);

    if (!booking) {
      throw new NotFoundException(`Réservation/visite avec l'ID ${id} non trouvée`);
    }

    return BookingMapper.toDtoWithDetails(booking);
  }

  async findByVisitor(visitorId: string, page: number = 1, limit: number = 10): Promise<BookingWithDetailsDto[]> {
    const bookings = await this.bookingRepository.findByVisitor(visitorId, page, limit);
    return BookingMapper.toDtoWithDetailsList(bookings);
  }

  async findByPublication(publicationId: string, page: number = 1, limit: number = 10): Promise<BookingWithDetailsDto[]> {
    const bookings = await this.bookingRepository.findByPublication(publicationId, page, limit);
    return BookingMapper.toDtoWithDetailsList(bookings);
  }

  async findByFilters(filters: BookingFiltersDto, page: number = 1, limit: number = 10): Promise<BookingWithDetailsDto[]> {
    const bookings = await this.bookingRepository.findByFilters(filters, page, limit);
    return BookingMapper.toDtoWithDetailsList(bookings);
  }

  async update(id: string, updateBookingDto: UpdateBookingDto): Promise<BookingDto> {
    const existingBooking = await this.bookingRepository.findById(id);

    if (!existingBooking) {
      throw new NotFoundException(`Réservation/visite avec l'ID ${id} non trouvée`);
    }

    // Vérifier la disponibilité si les dates changent
    if (updateBookingDto.startDate || updateBookingDto.endDate || updateBookingDto.date) {
      const startDate = updateBookingDto.startDate ? new Date(updateBookingDto.startDate) : existingBooking.startDate;
      const endDate = updateBookingDto.endDate ? new Date(updateBookingDto.endDate) : existingBooking.endDate;

      if (startDate >= endDate) {
        throw new BadRequestException('La date de début doit être antérieure à la date de fin');
      }

      const isAvailable = await this.bookingRepository.checkAvailability(
        existingBooking.publication.toString(),
        startDate,
        endDate,
        id
      );

      if (!isAvailable) {
        throw new ConflictException('La publication n\'est pas disponible pour ces dates');
      }
    }

    // Mettre à jour la réservation/visite
    const updatedBooking = await this.bookingRepository.update(id, updateBookingDto);

    if (!updatedBooking) {
      throw new NotFoundException(`Réservation/visite avec l'ID ${id} non trouvée`);
    }

    this.logger.log(`Booking ${id} updated`);
    
    return BookingMapper.toDto(updatedBooking);
  }

  async confirm(id: string, agentNotes?: string): Promise<BookingDto> {
    const updateData: UpdateBookingDto = {
      status: BookingStatus.CONFIRMED,
      agentNotes
    };

    return await this.update(id, updateData);
  }

  async cancel(id: string, agentNotes?: string): Promise<BookingDto> {
    const updateData: UpdateBookingDto = {
      status: BookingStatus.CANCELLED,
      agentNotes
    };

    return await this.update(id, updateData);
  }

  async complete(id: string, agentNotes?: string): Promise<BookingDto> {
    const updateData: UpdateBookingDto = {
      status: BookingStatus.COMPLETED,
      agentNotes
    };

    return await this.update(id, updateData);
  }

  async reject(id: string, agentNotes?: string): Promise<BookingDto> {
    const updateData: UpdateBookingDto = {
      status: BookingStatus.REJECTED,
      agentNotes
    };

    return await this.update(id, updateData);
  }

  async delete(id: string): Promise<void> {
    const booking = await this.bookingRepository.findById(id);

    if (!booking) {
      throw new NotFoundException(`Réservation/visite avec l'ID ${id} non trouvée`);
    }

    await this.bookingRepository.delete(id);
    this.logger.log(`Booking ${id} deleted`);
  }

  async getVisitorBookingsCount(visitorId: string): Promise<number> {
    return await this.bookingRepository.countByVisitor(visitorId);
  }

  async getPublicationBookingsCount(publicationId: string): Promise<number> {
    return await this.bookingRepository.countByPublication(publicationId);
  }

  async getStats(): Promise<any> {
    return await this.bookingRepository.getStats();
  }

  async checkAvailability(publicationId: string, startDate: string, endDate: string): Promise<{ available: boolean }> {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start >= end) {
      throw new BadRequestException('La date de début doit être antérieure à la date de fin');
    }

    const isAvailable = await this.bookingRepository.checkAvailability(publicationId, start, end);
    return { available: isAvailable };
  }
}
