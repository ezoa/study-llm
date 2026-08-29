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
import { OfferTypeService } from '../service/offer-type.service';
import { CreateOfferTypeDto } from '../dto/request/create-offer-type.dto';
import { OfferTypeDto } from '../dto/response/offer-type.dto';

@ApiTags('offer-types')
@Controller('offer-types')
export class OfferTypeController {
    constructor(private readonly offerTypeService: OfferTypeService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createOfferTypeDto: CreateOfferTypeDto) {
        return await this.offerTypeService.create(createOfferTypeDto);
    }

    @Get()
    async findAll(): Promise<OfferTypeDto[]> {
        return await this.offerTypeService.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<OfferTypeDto> {
        return await this.offerTypeService.findOne(id);
    }

    @Put(':id')
    async update(
        @Param('id') id: string,
        @Body() updateOfferTypeDto: CreateOfferTypeDto,
    ): Promise<OfferTypeDto> {
        return await this.offerTypeService.update(id, updateOfferTypeDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.offerTypeService.remove(id);
    }
}