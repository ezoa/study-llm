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
import { PaymentService } from 'src/api/subscription/service/payment.service';
import { Pager } from 'src/common/objects/pager';
import { ReservationSearchObject } from '../object/filters.object';

@Injectable()
export class ReservationService {
  private readonly logger = new Logger(ReservationService.name);
  constructor(
    private readonly reservationRepository: ReservationRepository,
    private readonly proprieteRepository: PropertyRepository,
    private readonly userService: UserService,
    private readonly paymentService: PaymentService,
  ) {}

  async create(
    user: any,
    createReservationDto: CreateReservationDto,
  ): Promise<ReservationDto> {
    this.logger.log(
      ` Reservation Creation Process started with data ; ${JSON.stringify(createReservationDto)} *** `,
    );

    const { propertyId, debut, fin } = createReservationDto;

    this.logger.log(` Search property with ID : ${propertyId} `);

    const property = await this.proprieteRepository.findOne(propertyId);
    if (!property) {
      throw new NotFoundException(`Property with ID ${propertyId} not found`);
    }

    if (!(property.forrent && property.residency)) {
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
      this.logger.log(` Une reservation existe == ${existingReservation} `);

      throw new ConflictException('Une reservation existe deja a ces dates !');
    }

    const newReservation = {
      ...createReservationDto,
      property: property.id,
      status: ReservationStatus.AVAILABLE,
      userInfo: userInfo,
      owner: property.ownerId,
    };

    const createdReservation =
      await this.reservationRepository.create(newReservation);

    const initPaymentResult = await this.paymentService.create(
      'RESERVATION',
      createdReservation.id,
      createdReservation.price,
      userInfo.contact,
    );

    if (!initPaymentResult) {
      throw new BadRequestException(
        "Nous n'avons pas pu enregistrer votre reservation",
      );
    }

    return initPaymentResult;
  }

  async findAll(
    filters: ReservationSearchObject,
    user?: any,
  ): Promise<Pager<ReservationDto>> {
    const query: any = {
      page: filters.page,
      limit: filters.limit,
      enable: true,
    };
    if (filters.status) query.status = filters.status;
    if (filters.debut) query.debut = { $gte: filters.debut };
    if (filters.fin) query.fin = { $lte: filters.fin };
    if (filters.property) query.property = filters.property;

    if (filters.user) {
      query.$or = [{ 'userInfo.id': filters.user }, { owner: filters.user }];
    }
    const sort: any = {};
    if (filters.sortBy) {
      sort[filters.sortBy] = filters.sortOrder === 'desc' ? -1 : 1;
    } else {
      sort["updatedAt"] = -1
    }

    this.logger.log(
      ` ** Filters are : ${JSON.stringify(query)} and sort is : ${JSON.stringify(sort)} ** `,
    );
    const [data, total] = await Promise.all([
      this.reservationRepository.searchAll(query, sort),
      this.reservationRepository.count(query),
    ]);
    return {
      page: filters.page,
      limit: filters.limit,
      totalPages: Math.ceil(total / filters.limit),
      data: data.map((item) => ReservationMapper.toDto(item)),
    };
  }

  /*

  async findAll(user?: any): Promise<ReservationDto[]> {
    if (user && user.type === UserType.USER.toLowerCase()) {
      return (await this.reservationRepository.findByVisitor(user.id)).map(
        (item) => ReservationMapper.toDto(item),
      );
    } else if (user && user.type === UserType.AGENT.toLowerCase()) {
      return (await this.reservationRepository.findByOwner(user.id)).map(
        (item) => ReservationMapper.toDto(item),
      );
    }
    return (await this.reservationRepository.findAll()).map((item) =>
      ReservationMapper.toDto(item),
    );
  }
*/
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
