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
import { PropertyFeatureService } from '../service/property-feature.service';
import { CreateFeatureDto } from '../dto/request/create-feature.dto';
import { PropertyFeatureDto } from '../dto/response/property-feature.dto';



@ApiTags('features')
@Controller('features')
export class PropertyFeatureController {
    constructor(private readonly featureService: PropertyFeatureService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createFeatureDto: CreateFeatureDto) {
        return await this.featureService.create(createFeatureDto);
    }

    @Get()
    async findAll(): Promise<PropertyFeatureDto[]> {
        return await this.featureService.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<PropertyFeatureDto> {
        return await this.featureService.findOne(id);
    }


    @Put(':id')
    async update(
        @Param('id') id: string,
        @Body() updateFeatureDto: CreateFeatureDto,
    ): Promise<PropertyFeatureDto> {
        return await this.featureService.update(id, updateFeatureDto);
    }



    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.featureService.remove(id);
    }
}
