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

import { AuthGuard } from '@nestjs/passport';
import { OptionalJwtAuthGuard } from 'src/common/guards/optional.guard';
import { PropertySearchObject } from '../object/filters.object';
import { Pager, PaginatedQuery } from 'src/common/objects/pager';


@ApiTags('properties')
@Controller('properties')
export class PropertyController {
  private readonly logger = new Logger(PropertyController.name);
  constructor(
    private readonly proprieteService: PropertyService,
  ) {}

  @UseGuards(OptionalJwtAuthGuard)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Request() req, @Body() createPropertyDto: CreatePropertyDto) {
    const { user } = req;
    console.log(user);
    return await this.proprieteService.create(user, createPropertyDto);
  }


  @UseGuards(OptionalJwtAuthGuard)
  @Get("stats")
  async getStats(@Request() req) {
    return await this.proprieteService.getStats();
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
  ): Promise<Pager<PropertyDto> > {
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

  //@UseGuards(AuthGuard('jwt'))
  @Get('agent/:agentId')
  async findByAgent(
    @Request() req,
    @Param('agentId') agentId: string, @Query() params?: PaginatedQuery): Promise<{ properties?: PropertyDto[]; pager?: Pager<PropertyDto> }> {
    const { user } = req;
    return await this.proprieteService.findByAgent(agentId, params);
  }

  //@UseGuards(AuthGuard('jwt'))
  @Get('agency/:agencyId')
  async findByAgency(@Request() req,
  @Param('agencyId') agencyId: string, @Query() params?: PaginatedQuery): Promise<{ properties?: PropertyDto[]; pager?: Pager<PropertyDto> }> {
    const { user } = req;
    return await this.proprieteService.findByAgency(agencyId, params);
  }

  @Get('type/:typeId')
  async findByType(@Param('typeId') typeId: string): Promise<PropertyDto[]> {
    return await this.proprieteService.findByType(typeId);
  }

  // TODO: Réimplémenter les favoris et la vérification des droits si nécessaire


  
  @UseGuards(OptionalJwtAuthGuard)
  @Get('find/:id')
  async findOne(@Request() req, @Param('id') id: string): Promise<PropertyDto> {
    const { user } = req;
    const ip = req.headers["x-real-ip"] || req.connection?.remoteAddress
    const fingerprint = req.headers["x-forwarded-fingerprint"]

    return await this.proprieteService.findOne(user, id);
  }


  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id') id: string,
    @Body() updatePropertyDto: CreatePropertyDto,
  ): Promise<PropertyDto> {
    return await this.proprieteService.update(id, updatePropertyDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): Promise<void> {
    return this.proprieteService.remove(id);
  }
}
