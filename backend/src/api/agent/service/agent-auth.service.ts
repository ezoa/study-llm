import {
  BadRequestException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AgentService } from './agent.service';
import { AgentLoginDto } from '../dto/request/agent-login.dto';
import { CreateAgentDto } from '../dto/request/create-agent.dto';
import { AgentOtpRequestDto, AgentOtpVerifyDto } from '../dto/request/agent-otp.dto';
import { AgentDto } from '../dto/response/agent.dto';
import { IToken, ITokenPayload } from '../../../shared/objects/token.object';
import { OtpService } from '../../../common/service/otp.service';
import { EmailService } from '../../../common/service/email.service';

@Injectable()
export class AgentAuthService {
  private readonly logger = new Logger(AgentAuthService.name);

  constructor(
    public readonly agentService: AgentService,
    private readonly jwtService: JwtService,
    private readonly otpService: OtpService,
    private readonly emailService: EmailService,
  ) {}

  async login(loginDto: AgentLoginDto): Promise<{
    message: string;
    email: string;
  }> {
    this.logger.log(`Login attempt for agent: ${loginDto.email}`);

    if (!loginDto.email || !loginDto.password) {
      throw new BadRequestException('Email et mot de passe requis');
    }

    const agent = await this.agentService.validateAgent(
      loginDto.email,
      loginDto.password,
    );

    if (!agent) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }

    // Générer et envoyer l'OTP par email
    const otp = this.otpService.generateOtp(agent.email);
    const emailSent = await this.emailService.sendOtpEmail(
      agent.email,
      otp,
      `${agent.prenom} ${agent.nom}`
    );

    if (!emailSent) {
      throw new BadRequestException('Erreur lors de l\'envoi de l\'email OTP');
    }

    this.logger.log(`OTP envoyé à ${agent.email} pour l'agent ${agent.email}`);

    return {
      message: 'Code de vérification envoyé par email',
      email: agent.email,
    };
  }

  async register(createAgentDto: CreateAgentDto): Promise<{
    message: string;
    email: string;
  }> {
    this.logger.log(`Registration attempt for agent: ${createAgentDto.email}`);

    if (!createAgentDto.password) {
      throw new BadRequestException('Mot de passe requis pour l\'inscription');
    }

    // Créer l'agent
    const agent = await this.agentService.create(createAgentDto);

    if (!agent) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }

    // Générer et envoyer l'OTP par email
    const otp = this.otpService.generateOtp(agent.email);
    const emailSent = await this.emailService.sendOtpEmail(
      agent.email,
      otp,
      `${agent.prenom} ${agent.nom}`
    );

    if (!emailSent) {
      throw new BadRequestException('Erreur lors de l\'envoi de l\'email OTP');
    }

    this.logger.log(`OTP envoyé à ${agent.email} pour l'agent ${agent.email}`);

    return {
      message: 'Code de vérification envoyé par email',
      email: agent.email,
    };
  }

  async verifyOtp(otpVerifyDto: AgentOtpVerifyDto): Promise<{
    token: IToken;
    agent: AgentDto;
  }> {
    this.logger.log(`OTP verification attempt for agent: ${otpVerifyDto.email}`);

    // Valider l'OTP
    const validation = this.otpService.validateOtp(otpVerifyDto.email, otpVerifyDto.otp);
    
    if (!validation.valid) {
      throw new UnauthorizedException(validation.message || 'OTP invalide');
    }

    // Récupérer l'agent
    const agent = await this.agentService.findByEmail(otpVerifyDto.email);
    
    if (!agent) {
      throw new UnauthorizedException('Agent non trouvé');
    }

    // Générer les tokens
    const token = this.generateTokens(agent);

    this.logger.log(`Agent ${agent.email} logged in successfully with OTP`);

    return {
      token,
      agent,
    };
  }

  async resendOtp(otpRequestDto: AgentOtpRequestDto): Promise<{
    message: string;
    email: string;
  }> {
    this.logger.log(`Resend OTP request for agent: ${otpRequestDto.email}`);

    // Vérifier que l'agent existe
    const agent = await this.agentService.findByEmail(otpRequestDto.email);
    
    if (!agent) {
      throw new UnauthorizedException('Agent non trouvé');
    }

    // Supprimer l'ancien OTP s'il existe
    this.otpService.removeOtp(otpRequestDto.email);

    // Générer et envoyer un nouveau OTP
    const otp = this.otpService.generateOtp(agent.email);
    const emailSent = await this.emailService.sendOtpEmail(
      agent.email,
      otp,
      `${agent.prenom} ${agent.nom}`
    );

    if (!emailSent) {
      throw new BadRequestException('Erreur lors de l\'envoi de l\'email OTP');
    }

    this.logger.log(`Nouvel OTP envoyé à ${agent.email}`);

    return {
      message: 'Nouveau code de vérification envoyé par email',
      email: agent.email,
    };
  }

  async validateToken(token: string): Promise<any> {
    try {
      const decoded = this.jwtService.verify(token);
      return decoded;
    } catch (error) {
      throw new UnauthorizedException('Token invalide');
    }
  }

  private generateTokens(agent: AgentDto): IToken {
    const payload: ITokenPayload = {
      sub: agent.id,
      userTypeGrade: 'agent',
      userTypeName: 'Agent',
      nom: agent.nom,
      prenoms: agent.prenom,
      telephone: agent.phone,
      email: agent.email,
      compteVerifier: true,
      is_admin_agency: agent.is_admin || false,
    };

    const accessTokenTtl = 24 * 60 * 60; // 24 heures en secondes
    const refreshTokenTtl = 7 * 24 * 60 * 60; // 7 jours en secondes

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: accessTokenTtl,
    });

    const refreshToken = this.jwtService.sign(
      { sub: agent.id, type: 'refresh' },
      {
        expiresIn: refreshTokenTtl,
      }
    );

    return {
      accessToken,
      refreshToken,
      ttl: accessTokenTtl,
      ttlRefresh: refreshTokenTtl,
    };
  }

  async refreshToken(agentId: string): Promise<{ access_token: string }> {
    const agent = await this.agentService.findOne(agentId);
    
    if (!agent) {
      throw new UnauthorizedException('Agent non trouvé');
    }

    const payload = {
      sub: agent.id,
      email: agent.email,
      type: 'agent',
      nom: agent.nom,
      prenom: agent.prenom,
      is_admin: agent.is_admin,
      agency: agent.agency?.id || null,
    };

    const access_token = this.jwtService.sign(payload, {
      expiresIn: '24h',
    });

    this.logger.log(`Token refreshed for agent: ${agent.email}`);

    return { access_token };
  }
}