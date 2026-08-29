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


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PropertyEntity.name, schema: PropertySchema },
      { name: PropertyAmnetyEntity.name, schema: PropertyAmnetySchema },
      { name: PropertyTypeEntity.name, schema: PropertyTypeSchema },
      { name: PropertyFeatureEntity.name, schema: PropertyFeatureSchema },
      { name: PropertyFavoriteEntity.name, schema: PropertyFavoriteSchema },
    ]),
    StorageModule,
  ],
  controllers: [PropertyController, PropertyAmnetyController, PropertyTypeController, PropertyFeatureController
  ],
  providers: [
    PropertyService, PropertyRepository, PropertyMapper,
    PropertyFavoriteService, PropertyFavoriteRepository,  PropertyFavoriteMapper,
    PropertyTypeService, PropertyTypeRepository, PropertyTypeMapper,
    PropertyAmnetyService, PropertyAmnetyRepository, PropertyAmnetyMapper,
    PropertyFeatureService, PropertyFeatureRepository, PropertyFeatureMapper
  ],
  exports: [],
})
export class PropertysModule { }