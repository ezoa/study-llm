import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { StorageModule } from "src/common/storage/storage.module";
import { PropertyEntity, PropertySchema } from "./model/property.model";
import { PropertyRepository } from "./repository/property.repository";
import { PropertyMapper } from "./mapper/property.mapper";
import { PropertyService } from "./service/property.service";
import { PropertyController } from "./controller/property.controller";
import { PropertyAmnetyController } from "./controller/property-amnety.controller";
import { PropertyAmnetyService } from "./service/property-amnety.service";
import { PropertyAmnetyMapper } from "./mapper/property-amnety.mapper";
import { PropertyAmnetyRepository } from "./repository/property-amnety.repository";
import { PropertyAmnetyEntity, PropertyAmnetySchema } from "./model/property-amnety.model";
import { PropertyFeatureController } from "./controller/property-feature.controller";
import { PropertyFeatureService } from "./service/property-feature.service";
import { PropertyFeatureRepository } from "./repository/property-feature.repository";
import { PropertyFeatureMapper } from "./mapper/property-feature.mapper";
import { PropertyFeatureEntity, PropertyFeatureSchema } from "./model/property-feature.model";
import { PropertyTypeEntity, PropertyTypeSchema } from "./model/property-type.model";
import { PropertyTypeController } from "./controller/property-type.controller";
import { PropertyTypeMapper } from "./mapper/property-type.mapper";
import { PropertyTypeRepository } from "./repository/property-type.repository";
import { PropertyTypeService } from "./service/property-type.service";
import { PropertyFavoriteService } from "./service/property-favorite.service";
import { PropertyFavoriteRepository } from "./repository/property-favorite.repository";
import { PropertyFavoriteMapper } from "./mapper/property-favorite.mapper";
import { PropertyFavoriteEntity, PropertyFavoriteSchema } from "./model/property-favorite.model";
import { ReservationEntity, ReservationSchema } from "./model/reservation.model";
import { ReservationController } from "./controller/reservation.controller";
import { ReservationService } from "./service/reservation.service";
import { ReservationMapper } from "./mapper/reservation.mapper";
import { ReservationRepository } from "./repository/reservation.repository";
import { UsersModule } from "../user/user.module";
import { CustomPassportModule } from "src/common/guards/passport.module";
import { VisiteEntity, VisiteSchema } from "./model/visite.model";
import { VisiteController } from "./controller/visite.controller";
import { VisiteService } from "./service/visite.service";
import { VisiteRepository } from "./repository/visite.repository";
import { VisiteMapper } from "./mapper/visite.mapper";
import { PropertyCommentService } from "./service/property-comment.service";
import { PropertyCommentRepository } from "./repository/property-comment.repository";
import { PropertyCommentMapper } from "./mapper/property-comment.mapper";
import { PropertyCommentController } from "./controller/property-comment.controller";
import { PropertyCommentEntity, PropertyCommentSchema } from "./model/property-comment.model";
import { PropertyStatService } from "./service/property-stats.service";
import { PropertyStatsController } from "./controller/property-stats.controller";
import { PromoCodeEntity, PromoCodeSchema } from "./model/promocode.model";
import { PromocodeController } from "./controller/promocode.controller";
import { PromoCodeService } from "./service/promocode.service";
import { PromoCodeRepository } from "./repository/promocode.repository";
import { PromoCodeMapper } from "./mapper/promocode.mapper";
import { SubscriptionModule } from "../subscription/subscription.module";
import { ProducerModule } from "src/common/cache/cache.module";
import { PropertyViewCountRepository } from "./repository/property-view-count.repository";
import { PropertyViewCountEntity , PropertyViewCountSchema} from "./model/property-view-count.model";


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PropertyEntity.name, schema: PropertySchema },
      { name: PropertyAmnetyEntity.name, schema: PropertyAmnetySchema },
      { name: PropertyTypeEntity.name, schema: PropertyTypeSchema },
      { name: PropertyFeatureEntity.name, schema: PropertyFeatureSchema },
      { name: PropertyFavoriteEntity.name, schema: PropertyFavoriteSchema },
      { name: ReservationEntity.name, schema: ReservationSchema },
      { name: VisiteEntity.name, schema: VisiteSchema },
      { name: PromoCodeEntity.name, schema: PromoCodeSchema },
      { name: PropertyCommentEntity.name, schema: PropertyCommentSchema },
      { name: PropertyViewCountEntity.name, schema: PropertyViewCountSchema },

      
    ]),
    StorageModule,
    UsersModule,
    SubscriptionModule,
    CustomPassportModule,
    ProducerModule
  ],
  controllers: [
    PromocodeController,
    PropertyController, 
    PropertyAmnetyController, 
    PropertyTypeController, 
    PropertyFeatureController,
    ReservationController,
    VisiteController,
    PropertyCommentController,
    PropertyStatsController
  ],
  providers: [
    PropertyStatService,PropertyViewCountRepository,
    PromoCodeService, PromoCodeRepository, PromoCodeMapper,
    VisiteService, VisiteRepository, VisiteMapper,
    PropertyCommentService, PropertyCommentRepository, PropertyCommentMapper,
    ReservationService, ReservationRepository, ReservationMapper,
    PropertyService, PropertyRepository, PropertyMapper,
    PropertyFavoriteService, PropertyFavoriteRepository,  PropertyFavoriteMapper,
    PropertyTypeService, PropertyTypeRepository, PropertyTypeMapper,
    PropertyAmnetyService, PropertyAmnetyRepository, PropertyAmnetyMapper,
    PropertyFeatureService, PropertyFeatureRepository, PropertyFeatureMapper
  ],
  exports: [PropertyService, ReservationService, VisiteService, PropertyStatService],
})
export class PropertysModule { }