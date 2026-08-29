import {
    Controller,
    Post,
    Body,
    HttpCode,
    HttpStatus
} from '@nestjs/common';
import { AuthAdminService } from '../service/auth-admin.service';
import { LoginAdminDto } from '../dto/request/login-admin.dto';
import { ApiTags } from '@nestjs/swagger';


@ApiTags('admins')
@Controller('auth/admin')
export class AuthAdminController {
    constructor(private readonly authService: AuthAdminService) { }

    @Post("login")
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() loginAdmindto: LoginAdminDto) {
        return await this.authService.login(loginAdmindto);
    }
}
