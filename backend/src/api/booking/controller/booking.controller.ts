import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { BookingService } from '../service/booking.service';
import { CreateReservationDto } from '../dto/request/create-reservation.dto';
import { CreateVisitDto } from '../dto/request/create-visit.dto';
import { UpdateBookingDto } from '../dto/request/update-booking.dto';
import { BookingFiltersDto } from '../dto/request/booking-filters.dto';
import { BookingDto } from '../dto/response/booking.dto';
import { BookingWithDetailsDto } from '../dto/response/booking-with-details.dto';
import { BookingType, BookingStatus } from '../model/booking.model';

@ApiTags('Bookings')
@Controller('bookings')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post('reservations')
  @ApiOperation({ summary: 'Créer une nouvelle réservation' })
  @ApiResponse({ status: 201, description: 'Réservation créée avec succès', type: BookingDto })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  @ApiResponse({ status: 409, description: 'Publication non disponible pour ces dates' })
  async createReservation(
    @Body() createReservationDto: CreateReservationDto,
    @Request() req: any,
  ): Promise<BookingDto> {
    return await this.bookingService.createReservation(createReservationDto, req.user.id);
  }

  @Post('visits')
  @ApiOperation({ summary: 'Créer une nouvelle visite' })
  @ApiResponse({ status: 201, description: 'Visite créée avec succès', type: BookingDto })
  @ApiResponse({ status: 400, description: 'Données invalides' })
  @ApiResponse({ status: 409, description: 'Publication non disponible pour cette date' })
  async createVisit(
    @Body() createVisitDto: CreateVisitDto,
    @Request() req: any,
  ): Promise<BookingDto> {
    return await this.bookingService.createVisit(createVisitDto, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer les réservations/visites avec filtres' })
  @ApiQuery({ name: 'type', required: false, enum: BookingType })
  @ApiQuery({ name: 'status', required: false, enum: BookingStatus })
  @ApiQuery({ name: 'publication', required: false, type: String })
  @ApiQuery({ name: 'visitor', required: false, type: String })
  @ApiQuery({ name: 'startDate', required: false, type: String })
  @ApiQuery({ name: 'endDate', required: false, type: String })
  @ApiQuery({ name: 'date', required: false, type: String })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Réservations/visites récupérées', type: [BookingWithDetailsDto] })
  async findByFilters(
    @Query() filters: BookingFiltersDto,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<BookingWithDetailsDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.bookingService.findByFilters(filters, pageNum, limitNum);
  }

  @Get('my-bookings')
  @ApiOperation({ summary: 'Récupérer les réservations/visites de l\'utilisateur connecté' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Réservations/visites récupérées', type: [BookingWithDetailsDto] })
  async getMyBookings(
    @Request() req: any,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
   
  ): Promise<BookingWithDetailsDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.bookingService.findByVisitor(req.user.id, pageNum, limitNum);
  }

  @Get('publication/:publicationId')
  @ApiOperation({ summary: 'Récupérer les réservations/visites d\'une publication' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Réservations/visites récupérées', type: [BookingWithDetailsDto] })
  async getPublicationBookings(
    @Param('publicationId') publicationId: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<BookingWithDetailsDto[]> {
    const pageNum = page ? Number(page) : 1;
    const limitNum = limit ? Number(limit) : 10;
    return await this.bookingService.findByPublication(publicationId, pageNum, limitNum);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une réservation/visite par ID' })
  @ApiResponse({ status: 200, description: 'Réservation/visite trouvée', type: BookingWithDetailsDto })
  @ApiResponse({ status: 404, description: 'Réservation/visite non trouvée' })
  async findById(@Param('id') id: string): Promise<BookingWithDetailsDto> {
    return await this.bookingService.findById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Mettre à jour une réservation/visite' })
  @ApiResponse({ status: 200, description: 'Réservation/visite mise à jour', type: BookingDto })
  @ApiResponse({ status: 404, description: 'Réservation/visite non trouvée' })
  async update(
    @Param('id') id: string,
    @Body() updateBookingDto: UpdateBookingDto,
  ): Promise<BookingDto> {
    return await this.bookingService.update(id, updateBookingDto);
  }

  @Put(':id/confirm')
  @ApiOperation({ summary: 'Confirmer une réservation/visite' })
  @ApiResponse({ status: 200, description: 'Réservation/visite confirmée', type: BookingDto })
  @ApiResponse({ status: 404, description: 'Réservation/visite non trouvée' })
  async confirm(
    @Param('id') id: string,
    @Body('agentNotes') agentNotes?: string,
  ): Promise<BookingDto> {
    return await this.bookingService.confirm(id, agentNotes);
  }

  @Put(':id/cancel')
  @ApiOperation({ summary: 'Annuler une réservation/visite' })
  @ApiResponse({ status: 200, description: 'Réservation/visite annulée', type: BookingDto })
  @ApiResponse({ status: 404, description: 'Réservation/visite non trouvée' })
  async cancel(
    @Param('id') id: string,
    @Body('agentNotes') agentNotes?: string,
  ): Promise<BookingDto> {
    return await this.bookingService.cancel(id, agentNotes);
  }

  @Put(':id/complete')
  @ApiOperation({ summary: 'Marquer une réservation/visite comme terminée' })
  @ApiResponse({ status: 200, description: 'Réservation/visite terminée', type: BookingDto })
  @ApiResponse({ status: 404, description: 'Réservation/visite non trouvée' })
  async complete(
    @Param('id') id: string,
    @Body('agentNotes') agentNotes?: string,
  ): Promise<BookingDto> {
    return await this.bookingService.complete(id, agentNotes);
  }

  @Put(':id/reject')
  @ApiOperation({ summary: 'Rejeter une réservation/visite' })
  @ApiResponse({ status: 200, description: 'Réservation/visite rejetée', type: BookingDto })
  @ApiResponse({ status: 404, description: 'Réservation/visite non trouvée' })
  async reject(
    @Param('id') id: string,
    @Body('agentNotes') agentNotes?: string,
  ): Promise<BookingDto> {
    return await this.bookingService.reject(id, agentNotes);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer une réservation/visite' })
  @ApiResponse({ status: 204, description: 'Réservation/visite supprimée' })
  @ApiResponse({ status: 404, description: 'Réservation/visite non trouvée' })
  async delete(@Param('id') id: string): Promise<void> {
    return await this.bookingService.delete(id);
  }

  @Get('stats/overview')
  @ApiOperation({ summary: 'Récupérer les statistiques générales' })
  @ApiResponse({ status: 200, description: 'Statistiques récupérées' })
  async getStats(): Promise<any> {
    return await this.bookingService.getStats();
  }

  @Get('stats/visitor/:visitorId')
  @ApiOperation({ summary: 'Récupérer le nombre de réservations/visites d\'un visiteur' })
  @ApiResponse({ status: 200, description: 'Nombre de réservations/visites' })
  async getVisitorBookingsCount(@Param('visitorId') visitorId: string): Promise<{ count: number }> {
    const count = await this.bookingService.getVisitorBookingsCount(visitorId);
    return { count };
  }

  @Get('stats/publication/:publicationId')
  @ApiOperation({ summary: 'Récupérer le nombre de réservations/visites d\'une publication' })
  @ApiResponse({ status: 200, description: 'Nombre de réservations/visites' })
  async getPublicationBookingsCount(@Param('publicationId') publicationId: string): Promise<{ count: number }> {
    const count = await this.bookingService.getPublicationBookingsCount(publicationId);
    return { count };
  }

  @Get('availability/:publicationId')
  @ApiOperation({ summary: 'Vérifier la disponibilité d\'une publication' })
  @ApiQuery({ name: 'startDate', required: true, type: String })
  @ApiQuery({ name: 'endDate', required: true, type: String })
  @ApiResponse({ status: 200, description: 'Disponibilité vérifiée' })
  async checkAvailability(
    @Param('publicationId') publicationId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ): Promise<{ available: boolean }> {
    return await this.bookingService.checkAvailability(publicationId, startDate, endDate);
  }
}
