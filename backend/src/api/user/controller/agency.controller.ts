import {
  Body,
  Request,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AgencyService } from '../service/agency.service';
import {
  CreateAgencyAdhesionDto,
  CreateAgencyAdminDto,
  CreateAgencyDto,
} from '../dto/request/create-agency.dto';
import { AgencyDto } from '../dto/response/agency.dto';
import { ApiTags } from '@nestjs/swagger';
import { UserDto } from '../dto/response/user.dto';
import { UserAgencyStatus } from '../object/user-agency-status.enum';
import { AuthGuard } from '@nestjs/passport';
import { UserService } from '../service/user.service';

@ApiTags('agencies')
@Controller('agencies')
export class AgencyController {
  constructor(private readonly aencyService: AgencyService,
    private readonly userService: UserService
  ) {}

  @Get()
  getUsers(@Query('isActive') isActive?: boolean) {
    return this.aencyService.getAll(isActive);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() aencyDto: CreateAgencyDto) {
    return this.aencyService.create(aencyDto);
  }


  @Post("promotion")
  @HttpCode(HttpStatus.CREATED)
  createPromotion(@Body() aencyDto: CreateAgencyAdminDto) {
    return this.userService.createAdminAgency(aencyDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('adhesion')
  @HttpCode(HttpStatus.CREATED)
  createAdhesion(@Request() req, @Body() aencyDto: CreateAgencyAdhesionDto) {
    const { user } = req;
    return this.aencyService.createAdhesion(user, aencyDto);
  }

  
  @UseGuards(AuthGuard('jwt'))
  @Get('self')
  async findUserAgency(@Request() req): Promise<any> {
    const { user } = req;
    return  await this.aencyService.findForUser(user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('users')
  async findAllUsersCheckAuthorize(@Request() req): Promise<any> {
    const { user } = req;
    return  await this.aencyService.findAgencymembersForUser(user);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<AgencyDto> {
    return await this.aencyService.findOne(id);
  }


  @Get(':id/users')
  async findAllUsers(
    @Param('id') id: string,
    @Query('status') status?: UserAgencyStatus,
  ): Promise<UserDto[]> {
    return await this.aencyService.findAgenceUsers(id, status);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: CreateAgencyDto,
  ): Promise<AgencyDto> {
    return await this.aencyService.update(id, updateUserDto);
  }

  @Put('activate/:id')
  async activateAgency(@Param('id') id: string): Promise<AgencyDto> {
    return await this.aencyService.updateAgencyStatus(id, true);
  }

  @Put(':id/validate/:user')
  async validateUserAgency(
    @Param('id') id: string,
    @Param('user') user: string,
  ): Promise<UserDto> {
    return await this.aencyService.updateUserAgencyStatus(id, user, true);
  }

  @Put(':id/invalidate/:user')
  async invalidateUserAgency(
    @Param('id') id: string,
    @Param('user') user: string,
  ): Promise<UserDto> {
    return await this.aencyService.updateUserAgencyStatus(id, user, false);
  }

  @Put('deactivate/:id')
  async deactivateAgency(@Param('id') id: string): Promise<AgencyDto> {
    return await this.aencyService.updateAgencyStatus(id, false);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): Promise<void> {
    return this.aencyService.remove(id);
  }
}
