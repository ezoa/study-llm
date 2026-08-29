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
  Query,
} from '@nestjs/common';
import { UserService } from '../service/user.service';
import { CreateUserDto } from '../dto/request/create-user.dto';
import { UserDto } from '../dto/response/user.dto';
import { ApiTags } from '@nestjs/swagger';
import { Pager } from 'src/common/objects/pager';
import { UserSearchObject } from '../object/filters.object';

@ApiTags('users')
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createUserDto: CreateUserDto) {
    return await this.userService.create(createUserDto);
  }

  @Post('client')
  @HttpCode(HttpStatus.CREATED)
  async adminCreateClient(@Body() createUserDto: CreateUserDto) {
    return await this.userService.createClient(createUserDto);
  }

  @Post('agent')
  @HttpCode(HttpStatus.CREATED)
  async adminCreateAgent(@Body() createUserDto: CreateUserDto) {
    return await this.userService.createAgent(createUserDto);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUser: CreateUserDto,
  ): Promise<UserDto> {
    return await this.userService.update(id, updateUser);
  }

  @Get()
  async findAll(): Promise<UserDto[]> {
    return await this.userService.findAll();
  }

  @Get('list')
  async listUsers(
    @Query('type') type?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<Pager<UserDto>> {
    const filters: UserSearchObject = {
      type,
      page: Number(page ? page : 1),
      limit: Number(limit ? limit : 10),
      sortOrder: 'asc',
    };

    return await this.userService.listUsers(filters);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<UserDto> {
    return await this.userService.findOne(id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): Promise<void> {
    return this.userService.remove(id);
  }
}
