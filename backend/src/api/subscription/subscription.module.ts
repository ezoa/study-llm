import { MongooseModule } from "@nestjs/mongoose";
import { OfferEntity, OfferSchema } from "./model/offer.model";
import { Module } from "@nestjs/common";
import { CustomPassportModule } from "src/common/guards/passport.module";
import { OfferController } from "./controller/offer.controller";
import { OfferService } from "./service/offer.service";
import { OfferRepository } from "./repository/offer.repository";
import { OfferMapper } from "./mapper/offer.mapper";
import { OfferTypeController } from "./controller/offer-type.controller";
import { OfferTypeService } from "./service/offer-type.service";
import { OfferTypeRepository } from "./repository/offer-type.repository";
import { OfferTypeMapper } from "./mapper/offer-type.mapper";
import { OfferTypeEntity, OfferTypeSchema } from "./model/offer-type.model";
import { PaymentService } from "./service/payment.service";
import { PaymentEntity, PaymentSchema } from "./model/payment.model";
import { PaymentRepository } from "./repository/payment.repository";
import { PaymentModule } from "src/common/payment/payment.nodule";
import { SubscriptionService } from "./service/subscription.service";
import { SubscriptionRepository } from "./repository/subscription.repository";
import { SubscriptionMapper } from "./mapper/subscription.mapper";
import { SubscriptionEntity, SubscriptionSchema } from "./model/subscription.model";
import { UsersModule } from "../user/user.module";
import { ProducerModule } from "src/common/cache/cache.module";


@Module({
    imports: [
      MongooseModule.forFeature([
        { name: OfferEntity.name, schema: OfferSchema },
        { name: PaymentEntity.name, schema: PaymentSchema },
        { name: OfferTypeEntity.name, schema: OfferTypeSchema },
        { name: SubscriptionEntity.name, schema: SubscriptionSchema },
      ]),
      CustomPassportModule,
      UsersModule,
      PaymentModule,
      ProducerModule
    ],
    controllers: [
      OfferController,
      OfferTypeController
    ],
    providers: [
      OfferTypeService, OfferTypeRepository, OfferTypeMapper,
      PaymentService,PaymentRepository,
      OfferService, OfferRepository, OfferMapper,
      SubscriptionService, SubscriptionRepository, SubscriptionMapper,
    ],
    exports: [PaymentService, SubscriptionService],
  })
  export class SubscriptionModule { }