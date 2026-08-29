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
} from '@nestjs/common';
import { VisiteDto } from '../dto/response/visite.dto';
import { ApiTags } from '@nestjs/swagger';
import { VisiteService } from '../service/visite.service';
import {
  CreateVisiteDto,
  UpdateVisiteDto,
} from '../dto/request/create-visite.dto';
import { AuthGuard } from '@nestjs/passport';
import { Pager } from 'src/common/objects/pager';
import { VisitSearchObject } from '../object/filters.object';

@ApiTags('visites')
@Controller('visites')
export class VisiteController {
  constructor(private readonly visiteService: VisiteService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Request() req, @Body() createVisiteDto: CreateVisiteDto) {
    const { user } = req;
    return await this.visiteService.create(user, createVisiteDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  async findAll(@Request() req): Promise<VisiteDto[]> {
    const { user } = req;
    return await this.visiteService.findAll(user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get("admin")
  async findAllAdmin(
    @Request() req,
    @Query('date') date?: Date,
    @Query('status') status?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder: 'asc' | 'desc' = 'desc',
  ): Promise<Pager<VisiteDto>> {
    const { user } = req;
     const filters: VisitSearchObject = {
          page: Number(page ? page : 1),
          limit: Number(limit ? limit : 10),
          sortBy,
          sortOrder,
          date,
          status
        };
    return await this.visiteService.findAllForAdmin(filters, user);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<VisiteDto> {
    return await this.visiteService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('check/:id')
  async chekIfUserVisited(
    @Request() req,
    @Param('id') id: string,
  ): Promise<VisiteDto> {
    const { user } = req;
    return await this.visiteService.checkForUser(user, id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateTypeDto: UpdateVisiteDto,
  ): Promise<VisiteDto> {
    const { user } = req;
    return await this.visiteService.update(id, updateTypeDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): Promise<void> {
    return this.visiteService.remove(id);
  }
}
