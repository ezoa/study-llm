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
import { ReservationDto } from '../dto/response/reservation.dto';
import { ApiTags } from '@nestjs/swagger';
import { ReservationService } from '../service/reservation.service';
import { CreateReservationDto } from '../dto/request/create-reservation.dto';
import { AuthGuard } from '@nestjs/passport';
import { Pager } from 'src/common/objects/pager';
import { ReservationSearchObject } from '../object/filters.object';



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

    @UseGuards(AuthGuard('jwt'))
      @Get("admin")
      async findAllAdmin(
        @Request() req,
        @Query('debut') debut?: Date,
        @Query('fin') fin?: Date,
        @Query('status') status?: string,
        @Query('page') page?: number,
        @Query('limit') limit?: number,
        @Query('sortBy') sortBy?: string,
        @Query('sortOrder') sortOrder: 'asc' | 'desc' = 'desc',
      ): Promise<Pager<ReservationDto>> {
        const { user } = req;
         const filters: ReservationSearchObject = {
              page: Number(page ? page : 1),
              limit: Number(limit ? limit : 10),
              sortBy,
              sortOrder,
              debut,
              fin,
              status
            };
        return await this.reservationService.findAllForAdmin(filters, user);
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
