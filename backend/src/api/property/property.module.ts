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
import { PropertyTypeEntity, PropertyTypeSchema } from "./model/property-type.model";
import { PropertyTypeController } from "./controller/property-type.controller";
import { PropertyTypeMapper } from "./mapper/property-type.mapper";
import { PropertyTypeRepository } from "./repository/property-type.repository";
import { PropertyTypeService } from "./service/property-type.service";
// Import des nouveaux composants projet
import { ProjectEntity, ProjectSchema } from "./model/project.model";
import { ProjectItemEntity, ProjectItemSchema } from "./model/project-item.model";
import { ProjectController } from "./controller/project.controller";
import { ProjectItemController } from "./controller/project-item.controller";
import { ProjectService } from "./service/project.service";
import { ProjectItemService } from "./service/project-item.service";
import { ProjectRepository } from "./repository/project.repository";
import { ProjectItemRepository } from "./repository/project-item.repository";
import { ProjectMapper } from "./mapper/project.mapper";
import { ProjectItemMapper } from "./mapper/project-item.mapper";
import { UsersModule } from "../user/user.module";
import { CustomPassportModule } from "src/common/guards/passport.module";
import { ZoneModule } from '../zone/zone.module';
import { AgentModule } from "../agent";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PropertyEntity.name, schema: PropertySchema },
      { name: PropertyAmnetyEntity.name, schema: PropertyAmnetySchema },
      { name: PropertyTypeEntity.name, schema: PropertyTypeSchema },
      { name: ProjectEntity.name, schema: ProjectSchema },
      { name: ProjectItemEntity.name, schema: ProjectItemSchema },
    ]),
    StorageModule,
    UsersModule,
    CustomPassportModule,
    ZoneModule,
    AgentModule,
  ],
  controllers: [
    PropertyController, 
    PropertyAmnetyController, 
    PropertyTypeController,
    ProjectController,
    ProjectItemController,
  ],
  providers: [
    PropertyService, PropertyRepository, PropertyMapper,
    PropertyTypeService, PropertyTypeRepository, PropertyTypeMapper,
    PropertyAmnetyService, PropertyAmnetyRepository, PropertyAmnetyMapper,
    ProjectService, ProjectRepository, ProjectMapper,
    ProjectItemService, ProjectItemRepository, ProjectItemMapper,
  ],
  exports: [
    PropertyService, 
    PropertyTypeService, 
    PropertyAmnetyService,
    ProjectService,
    ProjectItemService,
  ],
})
export class PropertysModule { }