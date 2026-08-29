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
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { AgentLoginDto } from '../dto/request/agent-login.dto';
import { CreateAgentDto } from '../dto/request/create-agent.dto';
import { AgentOtpRequestDto, AgentOtpVerifyDto } from '../dto/request/agent-otp.dto';
import { AgentAuthService } from '../service/agent-auth.service';
import { AgentDto } from '../dto/response/agent.dto';

@ApiTags('agent-auth')
@Controller('agent/auth')
export class AgentAuthController {
  private readonly logger = new Logger(AgentAuthController.name);

  constructor(
    private readonly agentAuthService: AgentAuthService,
  ) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Connexion d\'un agent (envoie OTP par email)' })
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
  async login(@Body() loginDto: AgentLoginDto): Promise<{
    message: string;
    email: string;
  }> {
    return await this.agentAuthService.login(loginDto);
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
        agent: { $ref: '#/components/schemas/AgentDto' },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'OTP invalide' })
  async verifyOtp(@Body() otpVerifyDto: AgentOtpVerifyDto) {
    return await this.agentAuthService.verifyOtp(otpVerifyDto);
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
  @ApiResponse({ status: 401, description: 'Agent non trouvé' })
  async resendOtp(@Body() otpRequestDto: AgentOtpRequestDto) {
    return await this.agentAuthService.resendOtp(otpRequestDto);
  }

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Inscription d\'un nouveau agent' })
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
  @ApiResponse({ status: 409, description: 'Un agent avec cet email existe déjà' })
  async register(@Body() createAgentDto: CreateAgentDto): Promise<{
    message: string;
    email: string;
  }> {
    return await this.agentAuthService.register(createAgentDto);
  }

  @Get('profile')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Récupérer le profil de l\'agent connecté' })
  @ApiResponse({
    status: 200,
    description: 'Profil récupéré avec succès',
    type: AgentDto,
  })
  @ApiResponse({ status: 401, description: 'Token invalide ou expiré' })
  async getProfile(@Request() req): Promise<AgentDto> {
    const agentId = req.user.sub;
    return await this.agentAuthService.agentService.findOne(agentId);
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
  async refreshToken(@Request() req): Promise<{ access_token: string }> {
    const agentId = req.user.sub;
    return await this.agentAuthService.refreshToken(agentId);
  }
}