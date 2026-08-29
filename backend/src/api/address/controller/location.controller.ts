import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Logger, Param, Post, Put } from '@nestjs/common';
import { LocationService } from '../service/location.service';
import { CreateLocationDto } from '../dto/request/create-location.dto';
import { LocationDto } from '../dto/response/location.dto';
import { ApiTags } from '@nestjs/swagger';


@ApiTags('location')
@Controller('location')
export class LocationController {
  private readonly logger = new Logger(LocationController.name);
  constructor(
    private readonly locationService : LocationService
  ) {}

  @Get()
  getLocations() {
    return this.locationService.getAll();
  }

  @Get('search/:word')
  searchLocations(@Param('word') word?: string) {
    return this.locationService.find(word);
  }


  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() locationDto: CreateLocationDto) {
    return this.locationService.create(locationDto);
  }


  
  @Get('find/:id')
  async findOne(@Param('id') id: number): Promise<LocationDto> {
      return await this.locationService.findOne(id);
  }

  @Put(':id')
  async update(
      @Param('id') id: number,
      @Body() updateLocationDto: CreateLocationDto,
  ): Promise<LocationDto> {
      return await this.locationService.update(id, updateLocationDto);
  }


  
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: number): Promise<void> {
      return this.locationService.remove(id);
  }
}
