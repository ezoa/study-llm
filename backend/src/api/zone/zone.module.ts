import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ZoneService } from './zone.service';
import { ZoneController } from './zone.controller';
import { SimpleCacheModule } from '../../common/cache/cache.module';

@Module({
  imports: [HttpModule, SimpleCacheModule],
  providers: [ZoneService],
  controllers: [ZoneController],
  exports: [ZoneService],
})
export class ZoneModule {} 