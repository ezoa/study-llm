import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put } from '@nestjs/common';
import { LocationTypeService } from '../service/location-type.service';
import { CreateLocationTypeDto } from '../dto/request/create-location-type.dto';
import { LocationTypeDto } from '../dto/response/location-type.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('location-types')
@Controller('location-types')
export class LocationTypeController {
  constructor(
    private readonly locationTypeService : LocationTypeService
  ) {}

  @Get()
  getUsers() {
    return this.locationTypeService.getAll();
  }


  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() locationTypeDto: CreateLocationTypeDto) {
    return this.locationTypeService.create(locationTypeDto);
  }


  
  @Get(':id')
  async findOne(@Param('id') id: number): Promise<LocationTypeDto> {
      return await this.locationTypeService.findOne(id);
  }

  @Put(':id')
  async update(
      @Param('id') id: number,
      @Body() updateUserDto: CreateLocationTypeDto,
  ): Promise<LocationTypeDto> {
      return await this.locationTypeService.update(id, updateUserDto);
  }


  
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: number): Promise<void> {
      return this.locationTypeService.remove(id);
  }
}
