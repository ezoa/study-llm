import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TemplateEntity, TemplateSchema } from './model/template.model';
import { TemplateRepository } from './repository/template.repository';
import { TemplateMapper } from './mapper/template.mapper';
import { TemplateService } from './service/template.service';
import { TemplateController } from './controller/template.controller';
import { CustomPassportModule } from 'src/common/guards/passport.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: TemplateEntity.name, schema: TemplateSchema },
    ]),
    CustomPassportModule,
  ],
  controllers: [
    TemplateController,
  ],
  providers: [
    TemplateService,
    TemplateRepository,
    TemplateMapper,
  ],
  exports: [
    TemplateService,
  ],
})
export class TemplateModule {}
