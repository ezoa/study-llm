import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    Delete,
    HttpCode,
    HttpStatus,
    Put,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PropertyTypeService } from '../service/property-type.service';
import { CreateTypeDto } from '../dto/request/create-type.dto';
import { PropertyTypeDto } from '../dto/response/property-type.dto';



@ApiTags('types')
@Controller('types')
export class PropertyTypeController {
    constructor(private readonly typeService: PropertyTypeService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createTypeDto: CreateTypeDto) {
        return await this.typeService.create(createTypeDto);
    }

    @Get()
    async findAll(): Promise<PropertyTypeDto[]> {
        return await this.typeService.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<PropertyTypeDto> {
        return await this.typeService.findOne(id);
    }


    @Put(':id')
    async update(
        @Param('id') id: string,
        @Body() updateTypeDto: CreateTypeDto,
    ): Promise<PropertyTypeDto> {
        return await this.typeService.update(id, updateTypeDto);
    }



    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.typeService.remove(id);
    }
}
