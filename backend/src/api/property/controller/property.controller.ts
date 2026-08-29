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
import { PropertyService } from '../service/property.service';
import { CreatePropertyDto } from '../dto/request/create-property.dto';
import { PropertyDto } from '../dto/response/property.dto';
import { ApiTags } from '@nestjs/swagger';



@ApiTags('properties')
@Controller('properties')
export class PropertyController {
    constructor(private readonly userService: PropertyService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createPropertyDto: CreatePropertyDto) {
        return await this.userService.create(createPropertyDto);
    }

    @Get()
    async findAll(): Promise<PropertyDto[]> {
        return await this.userService.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<PropertyDto> {
        return await this.userService.findOne(id);
    }


    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.userService.remove(id);
    }
}
