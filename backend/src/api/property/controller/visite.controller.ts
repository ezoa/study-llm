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
} from '@nestjs/common';
import { VisiteDto } from '../dto/response/visite.dto';
import { ApiTags } from '@nestjs/swagger';
import { VisiteService } from '../service/visite.service';
import { CreateVisiteDto, UpdateVisiteDto } from '../dto/request/create-visite.dto';
import { AuthGuard } from '@nestjs/passport';



@ApiTags('visites')
@Controller('visites')
export class VisiteController {
    constructor(
        private readonly visiteService: VisiteService
        ) { }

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
        return await this.visiteService.findAll(user)
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<VisiteDto> {
        return await this.visiteService.findOne(id);
    }


    @UseGuards(AuthGuard('jwt'))
    @Get('check/:id')
    async chekIfUserVisited(@Request() req, @Param('id') id: string): Promise<VisiteDto> {
        const { user } = req;
        return await this.visiteService.checkForUser(user,id);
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
