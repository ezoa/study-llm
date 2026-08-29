import {
    Controller,
    Post,
    Body,
    HttpCode,
    HttpStatus,
    Get,
    UseGuards,
    Req
} from '@nestjs/common';
import { AuthService } from '../service/auth.service';
import { LoginDto, OtpDto } from '../dto/request/login.dto';
import { ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { IGoogleTokenPayload } from 'src/shared/objects/token.object';


@ApiTags('auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }




    @Get('google-login')
    @HttpCode(HttpStatus.CREATED)
    @UseGuards(AuthGuard('google'))
    async googleLogin() {
        // appel automatiquement la page de session de google grace a passport et AuthGuard
    }


    @Get('google-verify')
    @HttpCode(HttpStatus.CREATED)
    @UseGuards(AuthGuard('google'))
    async googleVerify(@Req() request) {
        return await this.authService.googleWebLogin(request.user as IGoogleTokenPayload);
    }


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
