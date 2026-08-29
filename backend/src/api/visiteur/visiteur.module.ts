import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { VisiteurEntity, VisiteurSchema } from './model/visiteur.model';
import { VisiteurController } from './controller/visiteur.controller';
import { VisiteurAuthController } from './controller/visiteur-auth.controller';
import { VisiteurGoogleAuthController } from './controller/visiteur-google-auth.controller';
import { VisiteurService } from './service/visiteur.service';
import { VisiteurAuthService } from './service/visiteur-auth.service';
import { VisiteurGoogleAuthService } from './service/visiteur-google-auth.service';
import { VisiteurRepository } from './repository/visiteur.repository';
import { VisiteurMapper } from './mapper/visiteur.mapper';
import { CustomPassportModule } from 'src/common/guards/passport.module';
import { ProducerModule } from 'src/common/cache/cache.module';
import { HtmlGeneratorModule } from 'src/common/html/html.module';
import { CommonAppModule } from 'src/common/common.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: VisiteurEntity.name, schema: VisiteurSchema },
    ]),
    JwtModule.register({
      global: true,
    }),
    CustomPassportModule,
    ProducerModule,
    HtmlGeneratorModule,
    CommonAppModule,  
  ],
  controllers: [
    VisiteurController,
    VisiteurAuthController,
    VisiteurGoogleAuthController,
  ],
  providers: [
    VisiteurService,
    VisiteurAuthService,
    VisiteurGoogleAuthService,
    VisiteurRepository,
    VisiteurMapper,
  
  ],
  exports: [
    VisiteurService,
    VisiteurAuthService,
    VisiteurGoogleAuthService,
    VisiteurRepository,
    VisiteurMapper,
  
  ],
})
export class VisiteurModule {}
