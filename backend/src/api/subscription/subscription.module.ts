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


@Module({
    imports: [
      MongooseModule.forFeature([
        { name: OfferEntity.name, schema: OfferSchema },
        { name: OfferTypeEntity.name, schema: OfferTypeSchema },
      ]),
      CustomPassportModule
    ],
    controllers: [
      OfferController,
      OfferTypeController
    ],
    providers: [
      OfferTypeService, OfferTypeRepository, OfferTypeMapper,
      OfferService, OfferRepository, OfferMapper,
    ],
    exports: [],
  })
  export class SubscriptionModule { }