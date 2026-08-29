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
import { PropertyFavoriteService } from '../service/property-favorite.service';



@ApiTags('properties')
@Controller('properties')
export class PropertyController {
    constructor(
        private readonly userService: PropertyService,
        private readonly favoriteService: PropertyFavoriteService) { }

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

    @Put('favorite/:user/:id')
    @HttpCode(HttpStatus.CREATED)
    async addFavorite(@Param('user') userInfo: string, @Param('id') id: string) {
        return await this.favoriteService.set(userInfo, id);
    }

    @Delete('favorite/:user/:id')
    @HttpCode(HttpStatus.CREATED)
    async deleteFavorite(@Param('user') userInfo: string, @Param('id') id: string) {
        return await this.favoriteService.unset(userInfo, id);
    }



    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.userService.remove(id);
    }
}
