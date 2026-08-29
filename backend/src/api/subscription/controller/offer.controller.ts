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
import { OfferService } from '../service/offer.service';
import { CreateOfferDto } from '../dto/request/create-offer.dto';
import { OfferDto } from '../dto/response/offer.dto';



@ApiTags('offers')
@Controller('offers')
export class OfferController {
    constructor(private readonly offerService: OfferService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createOfferDto: CreateOfferDto) {
        return await this.offerService.create(createOfferDto);
    }

    @Get()
    async findAll(): Promise<OfferDto[]> {
        return await this.offerService.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<OfferDto> {
        return await this.offerService.findOne(id);
    }


    @Put(':id')
    async update(
        @Param('id') id: string,
        @Body() updateOfferDto: CreateOfferDto,
    ): Promise<OfferDto> {
        return await this.offerService.update(id, updateOfferDto);
    }



    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.offerService.remove(id);
    }
}
