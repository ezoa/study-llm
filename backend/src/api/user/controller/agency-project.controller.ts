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
import { AgencyProjectService } from '../service/agency-project.service';
import { CreateAgencyProjectDto } from '../dto/request/create-agency-project.dto';
import { AgencyProjectDto } from '../dto/response/agency-project.dto';


@ApiTags('agency-projects')
@Controller('agency-projects')
export class AgencyController {
    constructor(private readonly agencyProject: AgencyProjectService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createUserDto: CreateAgencyProjectDto) {
        return await this.agencyProject.create(createUserDto);
    }

    @Get()
    async findAll(): Promise<AgencyProjectDto[]> {
        return await this.agencyProject.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<AgencyProjectDto> {
        return await this.agencyProject.findOne(id);
    }

  
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.agencyProject.remove(id);
    }
}
