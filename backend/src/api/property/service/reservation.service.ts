import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';

import { Types } from 'mongoose';
import { ReservationDto } from '../dto/response/reservation.dto';
import { ReservationMapper } from '../mapper/reservation.mapper';
import { ReservationRepository } from '../repository/reservation.repository';
import { CreateReservationDto } from '../dto/request/create-reservation.dto';
import { PropertyRepository } from '../repository/property.repository';
import { ReservationStatus } from '../object/reservation-status.object';
import { UserService } from 'src/api/user/service/user.service';
import { FurnishingStatus } from '../object/furnishing-status.object';
import { UserType } from 'src/api/user/object/user-type.enum';

@Injectable()
export class ReservationService {
  private readonly logger = new Logger(ReservationService.name);
  constructor(
    private readonly reservationRepository: ReservationRepository,
    private readonly proprieteRepository: PropertyRepository,
    private readonly userService: UserService,
  ) {}

  async create(
    user: any,
    createReservationDto: CreateReservationDto,
  ): Promise<ReservationDto> {
    this.logger.log(
      ` *** Reservation Creation Process started with data ; ${JSON.stringify(createReservationDto)} *** `,
    );

    const { propertyId, debut, fin } = createReservationDto;

    this.logger.log(` Search property with ID : ${propertyId} `);

    const property = await this.proprieteRepository.findOne(propertyId);
    if (!property) {
      throw new NotFoundException(`Property with ID ${propertyId} not found`);
    }

    if (property.furnishingStatus !== FurnishingStatus.FURNISHED) {
      throw new ConflictException("La propriété n'est pas une residence");
    }

    const userInfo = await this.userService.findOne(user.id);

    this.logger.log(
      ` Search existing reservation with debut : ${debut} fin:  ${debut}`,
    );

    const existingReservation =
      await this.reservationRepository.hasIntervalOverlap(
        debut,
        fin,
        propertyId,
      );
    if (existingReservation) {
      throw new ConflictException('Une reservation existe deja a ces dates !');
    }

    const newReservation = {
      ...createReservationDto,
      property: property.id,
      status: ReservationStatus.AVAILABLE,
      userInfo: userInfo,
      owner : property.ownerId
    };

    return ReservationMapper.toDto(
      await this.reservationRepository.create(newReservation),
    );
  }

  async findAll(user?: any): Promise<ReservationDto[]> {
    
    if (user && user.type === UserType.USER.toLowerCase()) {
      return (await this.reservationRepository.findByVisitor(user.id)).map((item) =>
        ReservationMapper.toDto(item),
      );
    } else if (user && user.type === UserType.AGENT.toLowerCase()) {
      return (await this.reservationRepository.findByOwner(user.id)).map((item) =>
        ReservationMapper.toDto(item),
      );
    }
    return (await this.reservationRepository.findAll()).map((item) =>
      ReservationMapper.toDto(item),
    );
  }

  async findOne(id: string): Promise<ReservationDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const user = await this.reservationRepository.findOne(id);
    if (!user || !user.enable) {
      throw new NotFoundException(`Reservation with ID ${id} not found`);
    }
    return ReservationMapper.toDto(user);
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    await this.findOne(id);
    await this.reservationRepository.remove(id);
  }
}
