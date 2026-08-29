import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Logger,
  Get,
  UseGuards,
  Request,
  Req,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { VisiteurLoginDto } from '../dto/request/visiteur-login.dto';
import { CreateVisiteurDto } from '../dto/request/create-visiteur.dto';
import { VisiteurOtpRequestDto, VisiteurOtpVerifyDto } from '../dto/request/visiteur-otp.dto';
import { VisiteurAuthService } from '../service/visiteur-auth.service';
import { VisiteurDto } from '../dto/response/visiteur.dto';

@ApiTags('visiteur-auth')
@Controller('visiteur/auth')
export class VisiteurAuthController {
  private readonly logger = new Logger(VisiteurAuthController.name);

  constructor(
    private readonly visiteurAuthService: VisiteurAuthService,
  ) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Connexion d\'un visiteur (envoie OTP par email)' })
  @ApiResponse({
    status: 200,
    description: 'OTP envoyé par email',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string' },
        email: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Identifiants invalides' })
  async login(@Body() loginDto: VisiteurLoginDto) {
    return await this.visiteurAuthService.login(loginDto);
  }

  @Post('verify-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Vérifier l\'OTP et obtenir les tokens' })
  @ApiResponse({
    status: 200,
    description: 'Connexion réussie avec OTP',
    schema: {
      type: 'object',
      properties: {
        token: { $ref: '#/components/schemas/IToken' },
        visiteur: { $ref: '#/components/schemas/VisiteurDto' },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'OTP invalide' })
  async verifyOtp(@Body() otpVerifyDto: VisiteurOtpVerifyDto) {
    return await this.visiteurAuthService.verifyOtp(otpVerifyDto);
  }

  @Post('resend-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Renvoyer l\'OTP par email' })
  @ApiResponse({
    status: 200,
    description: 'Nouvel OTP envoyé',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string' },
        email: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Visiteur non trouvé' })
  async resendOtp(@Body() otpRequestDto: VisiteurOtpRequestDto) {
    return await this.visiteurAuthService.resendOtp(otpRequestDto);
  }

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Inscription d\'un nouveau visiteur' })
  @ApiResponse({
    status: 201,
    description: 'Inscription réussie',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string' },
        email: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 409, description: 'Un visiteur avec cet email existe déjà' })
  async register(@Body() createVisiteurDto: CreateVisiteurDto) {
    return await this.visiteurAuthService.register(createVisiteurDto);
  }

  @Get('profile')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Récupérer le profil du visiteur connecté' })
  @ApiResponse({
    status: 200,
    description: 'Profil récupéré avec succès',
    type: VisiteurDto,
  })
  @ApiResponse({ status: 401, description: 'Token invalide ou expiré' })
  async getProfile(@Request() req): Promise<VisiteurDto> {
    const visiteurId = req.user.sub;
    return await this.visiteurAuthService.visiteurService.findOne(visiteurId);
  }

  @Post('refresh')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Rafraîchir le token d\'accès' })
  @ApiResponse({
    status: 200,
    description: 'Token rafraîchi avec succès',
    schema: {
      type: 'object',
      properties: {
        access_token: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Token invalide ou expiré' })
  async refreshToken(@Request() req) {
    const visiteurId = req.user.sub;
    return await this.visiteurAuthService.refreshToken(visiteurId);
  }

  
}
