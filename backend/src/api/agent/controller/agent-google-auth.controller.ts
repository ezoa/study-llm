import {
  Controller,
  HttpCode,
  HttpStatus,
  Get,
  UseGuards,
  Req,
  Post,
  Body,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AgentGoogleAuthService } from '../service/agent-google-auth.service';
import { AuthGuard } from '@nestjs/passport';
import { IGoogleTokenPayload } from 'src/shared/objects/token.object';

@ApiTags('agent-google-auth')
@Controller('agent/google-auth')
export class AgentGoogleAuthController {
  constructor(private readonly authService: AgentGoogleAuthService) {}

  @Get('login')
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('google'))
  @ApiOperation({ summary: 'Démarrer la connexion Google pour les agents' })
  @ApiResponse({ status: 200, description: 'Redirection vers Google OAuth' })
  async googleLogin() {
    // Déclenche automatiquement le flux OAuth Google pour les agents
  }

  @Get('verify')
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('google'))
  @ApiOperation({ summary: 'Vérifier et traiter la connexion Google pour les agents' })
  @ApiResponse({ status: 200, description: 'Page HTML de succès ou d\'erreur' })
  async googleVerify(@Req() request) {
    return await this.authService.googleWebLogin(request.user as IGoogleTokenPayload);
  }

  @Post('api-login')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('google'))
  @ApiOperation({ summary: 'Connexion Google API pour les agents' })
  @ApiResponse({ status: 200, description: 'Tokens JWT pour l\'API' })
  async googleApiLogin(@Req() request) {
    return await this.authService.googleApiLogin(request.user as IGoogleTokenPayload);
  }

  @Post('link-account')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('google'))
  @ApiOperation({ summary: 'Lier un compte existant à Google' })
  @ApiResponse({ status: 200, description: 'Compte lié avec succès' })
  async linkGoogleAccount(@Req() request, @Body() body: { agentId: string }) {
    return await this.authService.linkGoogleAccount(body.agentId, request.user as IGoogleTokenPayload);
  }

  @Post('unlink-account')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Délier un compte Google' })
  @ApiResponse({ status: 200, description: 'Compte délié avec succès' })
  async unlinkGoogleAccount(@Body() body: { agentId: string }) {
    return await this.authService.unlinkGoogleAccount(body.agentId);
  }
}
