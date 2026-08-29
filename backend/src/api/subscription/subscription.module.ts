import { MongooseModule } from "@nestjs/mongoose";
import { OfferEntity, OfferSchema } from "./model/offer.model";
import { Module } from "@nestjs/common";
import { CustomPassportModule } from "src/common/guards/passport.module";
import { OfferController } from "./controller/offer.controller";
import { OfferService } from "./service/offer.service";
import { OfferRepository } from "./repository/offer.repository";
import { OfferMapper } from "./mapper/offer.mapper";




@Module({
    imports: [
      MongooseModule.forFeature([
        { name: OfferEntity.name, schema: OfferSchema },
      ]),
      CustomPassportModule
    ],
    controllers: [
      OfferController
    ],
    providers: [
      OfferService, OfferRepository, OfferMapper,
    ],
    exports: [],
  })
  export class SubscriptionModule { }