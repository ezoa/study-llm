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
} from '@nestjs/common';
import { ReservationDto } from '../dto/response/reservation.dto';
import { ApiTags } from '@nestjs/swagger';
import { ReservationService } from '../service/reservation.service';
import { CreateReservationDto } from '../dto/request/create-reservation.dto';
import { AuthGuard } from '@nestjs/passport';



@ApiTags('reservations')
@Controller('reservations')
export class ReservationController {
    constructor(
        private readonly reservationService: ReservationService
        ) { }

    @UseGuards(AuthGuard('jwt'))
    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(
        @Request() req, @Body() createReservationDto: CreateReservationDto) {
        const { user } = req;
        return await this.reservationService.create(user,  createReservationDto);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get()
    async findAll(@Request() req): Promise<ReservationDto[]> {
        const { user } = req;
        return await this.reservationService.findAll(user)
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
