import {
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';

import * as crypto from 'crypto';
import { Types } from 'mongoose';
import { CreateSubscriptionDto } from '../dto/request/create-subscription.dto';
import { SubscriptionRepository } from '../repository/subscription.repository';
import { SubscriptionMapper } from '../mapper/subscription.mapper';
import { SubscriptionDto } from '../dto/response/subscription.dto';
import { OfferService } from './offer.service';
import { UserService } from 'src/api/user/service/user.service';
import { SubscriptionStatus } from '../object/subscription-status.object';
import { EventType } from 'src/common/cache/constants/event-type.constant';
import { ProducerService } from 'src/common/cache/services/producer.service';
import { addDays } from 'date-fns';

@Injectable()
export class SubscriptionService {
  private readonly logger = new Logger(SubscriptionService.name);

  constructor(
    private readonly subscriptionRepository: SubscriptionRepository,
    private readonly offerService: OfferService,
    private readonly userService: UserService,
    private readonly producerService: ProducerService,
  ) {}

  getExpiryDate(nbDays: number) {
    return addDays(new Date(), nbDays);
  }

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
      expiryDate: this.getExpiryDate(foundOffer.durationValidityDays),
      transactionId: transactionId,
      durationDaysCounter: foundOffer.durationValidityDays,
      publicationNumberCounter: foundOffer.publicationNumber,
      status: SubscriptionStatus.ACTIVE,
    };
    return SubscriptionMapper.toDto(
      await this.subscriptionRepository.create(finalObject),
    );
  }

  async getUserActive(userId: any): Promise<SubscriptionDto> {
    this.logger.log(` Get User active subscription ; UserId :  ${userId}  `);
    const result = await this.subscriptionRepository.findForUser(userId);
    this.logger.log(
      ` User active subscription result :  ${JSON.stringify(result)}  `,
    );
    if (result) {
      return SubscriptionMapper.toDto(result);
    }
    return null;
  }

  async findAndCompareExpiryDate(date: Date) {
    this.logger.log(` Fetch Enable Subscription where expiry Date < ${date}  `);
    const subscriptions =
      await this.subscriptionRepository.findCompareByExpiryDate(date);

    this.logger.log(
      `Found ${subscriptions.length} subscriptions expiring before ${date}`,
    );
    return subscriptions;
  }

  async subscribeToSystemOffer(userId: any): Promise<void> {
    this.logger.log(
      `  New System Subscription Creation Process started for user ; ${userId} *** `,
    );

    const foundOffer = await this.offerService.findSystem();
    if (!foundOffer) {
      throw new InternalServerErrorException("L'offre systeme n'existe pas");
    }
    const userInfo = await this.userService.findOne(userId);
    const finalObject: SubscriptionDto = {
      userInfo: userInfo,
      offer: foundOffer,
      expiryDate: this.getExpiryDate(foundOffer.durationValidityDays),
      transactionId: `AKWABA-${crypto.randomBytes(16).toString('hex')}`,
      durationDaysCounter: foundOffer.durationValidityDays,
      publicationNumberCounter: foundOffer.publicationNumber,
      status: SubscriptionStatus.ACTIVE,
    };

    const result = await this.subscriptionRepository.create(finalObject);
    this.logger.log(
      `  New Subscription Creation Process Finished for user ; ${JSON.stringify(result)} *** `,
    );
  }

  async newPropertyAdded(owner: string): Promise<void> {
    this.logger.log(` ++ New Property Added Event for user; ${owner}  `);
    const subscription = await this.getUserActive(owner);
    const propertyCount = subscription.publicationNumberCounter - 1;
    this.logger.log(
      ` USER : ${owner} | New Property Count in subscription :  ${propertyCount}  `,
    );

    if (subscription) {
      if (propertyCount == 0) {
        subscription.enable = false;
        subscription.status = SubscriptionStatus.FINISH;
        subscription.publicationNumberCounter = propertyCount;
      } else {
        subscription.publicationNumberCounter = propertyCount;
      }
      await this.subscriptionRepository.update(subscription.id, subscription);
    } else {
      this.logger.log(
        ` USER : ${owner} |Does not have an active subscription `,
      );
    }
  }

  async terminateSubscription(subscriptionId: string) {
    const sub = await this.subscriptionRepository.findOne(subscriptionId);
    sub.enable = false;
    sub.status = SubscriptionStatus.TERMINATE;
    await this.subscriptionRepository.update(
      subscriptionId,
      SubscriptionMapper.toDto(sub),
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

    const sub = await this.subscriptionRepository.findOne(id);
    if (!sub || !sub.enable) {
      throw new NotFoundException(`Subscription with ID ${id} not found`);
    }
    return SubscriptionMapper.toDto(sub);
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid ID format');
    }

    await this.findOne(id);
    await this.subscriptionRepository.remove(id);
  }
}
