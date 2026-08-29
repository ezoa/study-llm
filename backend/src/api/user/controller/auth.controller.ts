import {
    Controller,
    Post,
    Body,
    HttpCode,
    HttpStatus
} from '@nestjs/common';
import { AuthService } from '../service/auth.service';
import { LoginDto } from '../dto/request/login.dto';
import { ApiTags } from '@nestjs/swagger';


@ApiTags('users')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post("login")
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createUserDto: LoginDto) {
        return await this.authService.login(createUserDto);
    }



    @Post("refresh-token")
    @HttpCode(HttpStatus.CREATED)
    async refreshToken(@Body() createUserDto: LoginDto) {
        return await this.authService.login(createUserDto);
    }



    @Post("forgot-password")
    @HttpCode(HttpStatus.OK)
    async forgotPassword(@Body() createUserDto: LoginDto) {
        return await this.authService.login(createUserDto);
    }
}
