import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query } from '@nestjs/common';
import { AgencyService } from '../service/agency.service';
import { CreateAgencyDto } from '../dto/request/create-agency.dto';
import { AgencyDto } from '../dto/response/agency.dto';
import { ApiTags } from '@nestjs/swagger';
import { UserDto } from '../dto/response/user.dto';

@ApiTags('agencies')
@Controller('agencies')
export class AgencyController {
  constructor(
    private readonly aencyService : AgencyService
  ) {}

  @Get()
  getUsers(
    @Query('isActive') isActive?: boolean
  ) {
    return this.aencyService.getAll(isActive);
  }


  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() aencyDto: CreateAgencyDto) {
    return this.aencyService.create(aencyDto);
  }


  
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<AgencyDto> {
      return await this.aencyService.findOne(id);
  }


  @Get(':id/users')
  async findAllUsers(@Param('id') id: string): Promise<UserDto[]> {
      return await this.aencyService.findAgenceUsers(id);
  }

  @Put(':id')
  async update(
      @Param('id') id: string,
      @Body() updateUserDto: CreateAgencyDto,
  ): Promise<AgencyDto> {
      return await this.aencyService.update(id, updateUserDto);
  }


  @Put('activate/:id')
  async activateAgency(
      @Param('id') id: string,
  ): Promise<AgencyDto> {
      return await this.aencyService.updateAgencyStatus(id, true);
  }



  @Put('deactivate/:id')
  async deactivateAgency(
      @Param('id') id: string
  ): Promise<AgencyDto> {
      return await this.aencyService.updateAgencyStatus(id, false);
  }


  
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): Promise<void> {
      return this.aencyService.remove(id);
  }
}
