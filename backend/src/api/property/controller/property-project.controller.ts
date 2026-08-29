import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { PropertyProjectService } from '../service/property-project.service';
import { PropertyProjectEntity } from '../model/property-project.model';

@Controller('property-projects')
export class PropertyProjectController {
  constructor(private readonly propertyProjectService: PropertyProjectService) {}

  @Post()
  create(@Body() data: Partial<PropertyProjectEntity>) {
    return this.propertyProjectService.create(data);
  }

  @Get()
  findAll() {
    return this.propertyProjectService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.propertyProjectService.findById(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<PropertyProjectEntity>) {
    return this.propertyProjectService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.propertyProjectService.delete(id);
  }
} 