import { Module } from '@nestjs/common';
import { HtmlGeneratorService } from './html-generator.service';

@Module({
  providers: [HtmlGeneratorService],
  exports: [HtmlGeneratorService],
})
export class HtmlGeneratorModule {} 