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
import { AdminService } from '../service/admin.service';
import { CreateAdminDto } from '../dto/request/create-admin.dto';
import { ApiTags } from '@nestjs/swagger';
import { AdminDto } from '../dto/response/admin.dto';


@ApiTags('admins')
@Controller('admins')
export class AdminController {
    constructor(private readonly userService: AdminService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createAdminDto: CreateAdminDto) {
        return await this.userService.create(createAdminDto);
    }

    @Get()
    async findAll(): Promise<AdminDto[]> {
        return await this.userService.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<AdminDto> {
        return await this.userService.findOne(id);
    }

    @Put(':id')
    async update(
        @Param('id') id: string,
        @Body() updateAdminDto: CreateAdminDto,
    ): Promise<AdminDto> {
        return await this.userService.update(id, updateAdminDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.userService.remove(id);
    }
}
