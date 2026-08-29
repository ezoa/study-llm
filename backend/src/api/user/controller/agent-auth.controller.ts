import { Controller, Post, Body, HttpCode, HttpStatus, Get, UseGuards, Req } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AgentAuthService } from '../service/agent-auth.service';
import { LoginDto, OtpDto, RefreshTokenDto, ForgotPasswordDto, ResetPasswordDto } from '../dto/request/login.dto';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('agent-auth')
@Controller('agent/auth')
export class AgentAuthController {
  constructor(private readonly authService: AgentAuthService) {}

  @Get('google-login')
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('google'))
  async googleLogin() {
    // Triggers Google OAuth flow for agent
  }

  @Get('google-verify')
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('google'))
  async googleVerify(@Req() request) {
    return await this.authService.googleWebLogin(request.user);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('check-otp')
  @HttpCode(HttpStatus.OK)
  async checkOtp(@Body() dto: OtpDto) {
    return this.authService.checkOtp(dto);
  }

  @Post('refresh-token')
  @HttpCode(HttpStatus.OK)
  async refreshToken(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshToken(dto);
  }

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  async forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.forgotPassword(dto);
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  async resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto);
  }
} 