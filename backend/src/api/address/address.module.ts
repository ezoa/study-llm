import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LocationEntity } from "./model/location.model";
import { LocationTypeEntity } from "./model/location-type.model";
import { LocationController } from "./controller/location.controller";
import { LocationTypeController } from "./controller/location-type.controller";
import { LocationService } from "./service/location.service";
import { LocationTypeService } from "./service/location-type.service";
import { LocationMapper } from "./mapper/location.mapper";
import { LocationTypeMapper } from "./mapper/location-type.mapper";

@Module({
    imports: [
        TypeOrmModule.forFeature([
            LocationTypeEntity,
            LocationEntity
        ])
    ],
    controllers: [LocationTypeController, LocationController
    ],
    providers: [
        LocationTypeService, LocationService, LocationTypeMapper,LocationMapper
    ],
    exports: [],
  })
  export class AddressModule { }