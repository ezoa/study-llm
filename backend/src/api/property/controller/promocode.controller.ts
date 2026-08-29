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
import { CreatePromoCodeDto } from '../dto/request/create-promocode.dto';
import { PromoCodeDto } from '../dto/response/promocode.dto';
import { PromoCodeService } from '../service/promocode.service';



@ApiTags('promocode')
@Controller('promocode')
export class PromocodeController {
    constructor(private readonly promoCodeService: PromoCodeService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createAmnetyDto: CreatePromoCodeDto) {
        return await this.promoCodeService.create(createAmnetyDto);
    }

    @Get()
    async findAll(): Promise<PromoCodeDto[]> {
        return await this.promoCodeService.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<PromoCodeDto> {
        return await this.promoCodeService.findOne(id);
    }


    @Put(':id')
    async update(
        @Param('id') id: string,
        @Body() updatePromoCode: CreatePromoCodeDto,
    ): Promise<PromoCodeDto> {
        return await this.promoCodeService.update(id, updatePromoCode);
    }



    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.promoCodeService.remove(id);
    }
}
