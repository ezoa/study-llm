import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  Put,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ReservationService } from '../service/reservation.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateReservationDto } from '../dto/create-reservation.dto';
import { ReservationDto } from '../dto/reservation.dto';

@ApiTags('reservations')
@Controller('reservations')
export class ReservationController {
  constructor(private readonly reservationService: ReservationService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Request() req,
    @Body() createReservationDto: CreateReservationDto,
  ) {
    const { user } = req;
    return await this.reservationService.create(user, createReservationDto);
  }


  @Get(':id')
  async findOne(@Param('id') id: string): Promise<ReservationDto> {
    return await this.reservationService.findOne(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): Promise<void> {
    return this.reservationService.remove(id);
  }
}
