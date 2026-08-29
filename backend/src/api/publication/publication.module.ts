import { Module, forwardRef } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { PublicationEntity, PublicationSchema } from "./model/publication.model";
import { PublicationRepository } from "./repository/publication.repository";
import { PublicationMapper } from "./mapper/publication.mapper";
import { PublicationService } from "./service/publication.service";
import { PublicationController } from "./controller/publication.controller";
import { CustomPassportModule } from "src/common/guards/passport.module";

// Import des modules nécessaires pour les snapshots (avec forwardRef pour éviter les dépendances circulaires)
import { PropertysModule } from "../property/property.module";
import { AgentModule } from "../agent/agent.module";
import { CommentEntity, CommentSchema } from "./model/comment.model";
import { CommentController } from "./controller/comment.controller";
import { CommentService } from "./service/comment.service";
import { CommentRepository } from "./repository/comment.repository";
import { CommentMapper } from "./mapper/comment.mapper";

import { FavoriteEntity, FavoriteSchema } from './model/favorite.model';
import { FavoriteRepository } from './repository/favorite.repository';
import { FavoriteMapper } from './mapper/favorite.mapper';
import { FavoriteService } from '../publication/service/favorite.service';
import { FavoriteController } from './controller/favorite.controller';
import { FavoritePublicationService } from "./service/favorite-publication.service";
import { PublicationFinderService } from "./service/publication-finder.service";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: PublicationEntity.name, schema: PublicationSchema },
      { name: CommentEntity.name, schema: CommentSchema },
      { name: FavoriteEntity.name, schema: FavoriteSchema },
    ]),
    CustomPassportModule,
    // Utilisation de forwardRef pour éviter les dépendances circulaires
    PropertysModule,
    AgentModule,
    
  ],
  controllers: [
    PublicationController,
    CommentController,
    FavoriteController
  ],
  providers: [
    PublicationService, 
    PublicationFinderService,
    PublicationRepository, 
    PublicationMapper,

    CommentService,
    CommentRepository,
    CommentMapper,

    FavoriteService,
    FavoritePublicationService,
    FavoriteRepository,
    FavoriteMapper,
  ],
  exports: [
    PublicationService,
    CommentService,
    PublicationFinderService,
    FavoritePublicationService,
  ],
})
export class PublicationModule { }
