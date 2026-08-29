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
import { PropertyAmnetyService } from '../service/property-amnety.service';
import { CreateAmnetyDto } from '../dto/request/create-amnety.dto';
import { PropertyAmnetyDto } from '../dto/response/property-amnety.dto';



@ApiTags('amneties')
@Controller('amneties')
export class PropertyAmnetyController {
    constructor(private readonly amnetyService: PropertyAmnetyService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createAmnetyDto: CreateAmnetyDto) {
        return await this.amnetyService.create(createAmnetyDto);
    }

    @Get()
    async findAll(): Promise<PropertyAmnetyDto[]> {
        return await this.amnetyService.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<PropertyAmnetyDto> {
        return await this.amnetyService.findOne(id);
    }


    @Put(':id')
    async update(
        @Param('id') id: string,
        @Body() updateAmnetyDto: CreateAmnetyDto,
    ): Promise<PropertyAmnetyDto> {
        return await this.amnetyService.update(id, updateAmnetyDto);
    }



    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.amnetyService.remove(id);
    }
}
