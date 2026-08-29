import { Controller, Get, Param, Query } from '@nestjs/common';
import { ZoneService } from './zone.service';

@Controller('zones')
export class ZoneController {
  constructor(private readonly zoneService: ZoneService) {}

  @Get('autocomplete')
  async autocomplete(@Query('q') query: string) {
    return this.zoneService.autocomplete(query);
  }

  @Get(':id')
  async getDetail(@Param('id') id: string) {
    return this.zoneService.getDetail(id);
  }


  @Get('reverse/:lat/:lng')
  async getReverseGeoCode(@Param('lat') lat: string, @Param('lng') lng: string) {
    return this.zoneService.reverseSearch(lat, lng);
  }
} 