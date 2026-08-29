import {
    Controller,
    Post,
    Body,
    HttpCode,
    HttpStatus
} from '@nestjs/common';
import { AuthService } from '../service/auth.service';
import { LoginDto } from '../dto/request/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post("login")
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createUserDto: LoginDto) {
        return await this.authService.login(createUserDto);
    }
}
