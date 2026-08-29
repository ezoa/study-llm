import {
    Controller,
    Post,
    Body,
    HttpCode,
    HttpStatus
} from '@nestjs/common';
import { AuthService } from '../service/auth.service';
import { LoginDto, OtpDto } from '../dto/request/login.dto';
import { ApiTags } from '@nestjs/swagger';


@ApiTags('auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post("login")
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createUserDto: LoginDto) {
        return await this.authService.login(createUserDto);
    }



    @Post("check-otp")
    @HttpCode(HttpStatus.CREATED)
    async checkOtp(@Body() createUserDto: OtpDto) {
        return await this.authService.checkOtp(createUserDto);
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
