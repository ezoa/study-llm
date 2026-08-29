import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';

import { Types } from 'mongoose';
import { CreateSubscriptionDto } from '../dto/request/create-subscription.dto';
import { SubscriptionRepository } from '../repository/subscription.repository';
import { SubscriptionMapper } from '../mapper/subscription.mapper';
import { SubscriptionDto } from '../dto/response/subscription.dto';
import { OfferService } from './offer.service';
import { UserService } from 'src/api/user/service/user.service';
import { SubscriptionStatus } from '../object/subscription-status.object';

@Injectable()
export class SubscriptionService {
  private readonly logger = new Logger(SubscriptionService.name);

  constructor(
    private readonly subscriptionRepository: SubscriptionRepository,
    private readonly offerService: OfferService,
    private readonly userService: UserService,
  ) {}

  async create(
    user: any,
    createSubscriptionDto: CreateSubscriptionDto,
  ): Promise<SubscriptionDto> {
    this.logger.log(
      ` *** Subscription Creation Process started with data ; ${JSON.stringify(createSubscriptionDto)} *** `,
    );

    const { offerId, transactionId } = createSubscriptionDto;
    const foundOffer = await this.offerService.findOne(offerId);
    if (!foundOffer) {
      throw new BadRequestException("L'offre n'existe pas");
    }
    const userInfo = await this.userService.findOne(user.id);
    const finalObject: SubscriptionDto = {
      userInfo: userInfo,
      offer: foundOffer,
      transactionId: transactionId,
      durationDaysCounter : foundOffer.durationValidityDays,
      propertyNumberCounter : foundOffer.propertyNumber,
      status: SubscriptionStatus.ACTIVE
    };
    return SubscriptionMapper.toDto(
      await this.subscriptionRepository.create(finalObject),
    );
  }

  async findAll(): Promise<SubscriptionDto[]> {
    return (await this.subscriptionRepository.findAll()).map((item) =>
      SubscriptionMapper.toDto(item),
    );
  }

  async findOne(id: string): Promise<SubscriptionDto> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    const user = await this.subscriptionRepository.findOne(id);
    if (!user || !user.enable) {
      throw new NotFoundException(`Subscription with ID ${id} not found`);
    }
    return SubscriptionMapper.toDto(user);
  }


  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    await this.findOne(id);
    await this.subscriptionRepository.remove(id);
  }
}
