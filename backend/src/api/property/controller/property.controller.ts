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
  UseGuards,
  Request,
  Query,
  Logger,
} from '@nestjs/common';
import { PropertyService } from '../service/property.service';
import { CreatePropertyDto } from '../dto/request/create-property.dto';
import { PropertyDto } from '../dto/response/property.dto';
import { ApiTags } from '@nestjs/swagger';
import { PropertyFavoriteService } from '../service/property-favorite.service';
import { AuthGuard } from '@nestjs/passport';
import { OptionalJwtAuthGuard } from 'src/common/guards/optional.guard';
import { PropertySearchObject } from '../object/filters.object';
import { Pager } from 'src/common/objects/pager';


@ApiTags('properties')
@Controller('properties')
export class PropertyController {
  private readonly logger = new Logger(PropertyController.name);
  constructor(
    private readonly proprieteService: PropertyService,
    private readonly favoriteService: PropertyFavoriteService,
  ) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Request() req, @Body() createPropertyDto: CreatePropertyDto) {
    const { user } = req;
    return await this.proprieteService.create(user, createPropertyDto);
  }


  @UseGuards(OptionalJwtAuthGuard)
  @Get("resume")
  async listProperties(@Request() req) {
    const { user } = req;
    return await this.proprieteService.resumeByType(user);
  }

  @UseGuards(OptionalJwtAuthGuard)
  @Get()
  async findAll(
    @Request() req,
    @Query('prixMin') prixMin?: number,
    @Query('prixMax') prixMax?: number,
    @Query('surfaceMin') surfaceMin?: number,
    @Query('surfaceMax') surfaceMax?: number,
    @Query('bedroom') bedroom?: number,
    @Query('bath') bath?: number,
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('city') city?: string,
    @Query('meuble') furnished?: boolean,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder: 'asc' | 'desc' = 'desc',
  ): Promise<Pager<PropertyDto>> {
    const { user } = req;

    const filters: PropertySearchObject = {
      prixMin: prixMin ? Number(prixMin) : undefined,
      prixMax: prixMax ? Number(prixMax) : undefined,
      surfaceMin: surfaceMin ? Number(surfaceMin) : undefined,
      surfaceMax: surfaceMax ? Number(surfaceMax) : undefined,
      bedroom: bedroom ? Number(bedroom) : undefined,
      bath: bath ? Number(bath) : undefined,
      type,
      status,
      city,
      furnished: furnished ? Boolean(furnished) : undefined,
      page: Number(page ? page : 1),
      limit: Number(limit ? limit : 10),
      sortBy,
      sortOrder,
    };

    return await this.proprieteService.findAll(user, filters);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('self')
  async findForOwner(
    @Request() req,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder: 'asc' | 'desc' = 'desc',
  ): Promise<Pager<PropertyDto>> {
    const { user } = req;
    const filters: PropertySearchObject = {
      page: Number(page ? page : 1),
      limit: Number(limit ? limit : 10),
      sortBy,
      sortOrder,
    };
    return await this.proprieteService.findUserProperties(user, filters);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('favorites')
  async findFavoriteForUser(@Request() req): Promise<PropertyDto[]> {
    const { user } = req;
 
    return await this.proprieteService.findUserFavoritesProperties(user);
  }


  @UseGuards(AuthGuard('jwt'))
  @Get('check-right')
  async checkRightForCreation(@Request() req): Promise<PropertyDto[]> {
    const { user } = req;
    this.logger.log("Checking right to create a house ")
    return await this.proprieteService.checkUserRights(user);
  }


  
  @UseGuards(OptionalJwtAuthGuard)
  @Get('find/:id')
  async findOne(@Request() req, @Param('id') id: string): Promise<PropertyDto> {
    const { user } = req;
    const ip = req.headers["x-real-ip"] || req.connection?.remoteAddress
    const fingerprint = req.headers["x-forwarded-fingerprint"]

    return await this.proprieteService.findOne(user, id, ip, fingerprint);
  }

  @UseGuards(AuthGuard('jwt'))
  @Put('favorite/:id')
  @HttpCode(HttpStatus.OK)
  async addFavorite(@Request() req, @Param('id') id: string) {
    const { user } = req;
    return await this.favoriteService.set(user.id, id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete('favorite/:id')
  @HttpCode(HttpStatus.OK)
  async deleteFavorite(@Request() req, @Param('id') id: string) {
    const { user } = req;
    return await this.favoriteService.unset(user.id, id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): Promise<void> {
    return this.proprieteService.remove(id);
  }
}
