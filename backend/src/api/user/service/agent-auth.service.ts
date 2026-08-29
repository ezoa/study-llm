import { Injectable, UnauthorizedException, NotFoundException, Logger } from '@nestjs/common';
import { AgentService } from './agent.service';
import { PasswordService } from 'src/common/service/password.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { LoginDto, OtpDto, RefreshTokenDto, ForgotPasswordDto, ResetPasswordDto } from '../dto/request/login.dto';
import { IGoogleTokenPayload } from 'src/shared/objects/token.object';

@Injectable()
export class AgentAuthService {
  private readonly logger = new Logger(AgentAuthService.name);

  constructor(
    private readonly agentService: AgentService,
    private readonly passwordService: PasswordService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async googleFindOrCreate(user: IGoogleTokenPayload) {
    let foundAgent: any = (await this.agentService.findByEmail(user.email))[0];
    if (!foundAgent) {
      // Create agent with minimal info
      const randomPassword = Math.random().toString(36).slice(-10) + 'A1!';
      const agentData = {
        firstName: user.firstName || 'Agent',
        lastName: user.lastName || 'Google',
        email: user.email,
        contact: user.email, // Use email as contact if no phone
        password: await this.passwordService.hashPassword(randomPassword),
        enable: true,
        active: true,
        fromSocial: true,
        userType: 'AGENT',
      };
      foundAgent = await this.agentService.create(agentData as any);
    }
    return foundAgent;
  }

  async googleWebLogin(user: IGoogleTokenPayload) {
    this.logger.log(user);
    if (!user) {
      throw new UnauthorizedException('Invalid Google Infos');
    }
    let foundAgent: any = await this.googleFindOrCreate(user);
    this.logger.debug(`Ready to generate Agent Tokens`);
    const tokens = this.generateTokens(foundAgent);
    foundAgent.lastConnexion = new Date();
    foundAgent.refreshToken = tokens.refreshToken;
    // Update agent entity
    await this.agentService.update(foundAgent.id, foundAgent);
    return tokens;
  }

  async login(dto: LoginDto) {
    const agents = await this.agentService.findByUserContact(dto.contact);
    const agent = agents[0];
    if (!agent) throw new NotFoundException('Agent not found');
    const valid = await this.passwordService.comparePasswords(dto.password, agent.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');
    const tokens = this.generateTokens(agent);
    agent.lastConnexion = new Date();
    agent.refreshToken = tokens.refreshToken;
    // Update agent entity
    await this.agentService.update(agent.id, agent);
    return tokens;
  }

  async checkOtp(dto: OtpDto) {
    // For demo: just activate agent
    const agents = await this.agentService.findByUserContact(dto.contact);
    const agent = agents[0];
    if (!agent) throw new NotFoundException('Agent not found');
    agent.active = true;
    // Update agent entity
    await this.agentService.update(agent.id, agent);
    return { success: true };
  }

  async refreshToken(dto: RefreshTokenDto) {
    // For demo: decode and re-issue tokens
    try {
      const payload = this.jwtService.verify(dto.refreshToken, { secret: this.configService.get('JWT_REFRESH_SECRET') });
      const agents = await this.agentService.findByEmail(payload.email);
      const agent = agents[0];
      if (!agent) throw new NotFoundException('Agent not found');
      const tokens = this.generateTokens(agent);
      agent.lastConnexion = new Date();
      agent.refreshToken = tokens.refreshToken;
      // Update agent entity
      await this.agentService.update(agent.id, agent);
      return tokens;
    } catch (e) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    // For demo: just return success
    // In production, send OTP or reset link
    return { success: true };
  }

  async resetPassword(dto: ResetPasswordDto) {
    // For demo: just return success
    // In production, verify OTP and update password
    return { success: true };
  }

  generateTokens(agent: any) {
    const payload = {
      firstName: agent.firstName,
      lastName: agent.lastName,
      email: agent.email,
      contact: agent.contact,
      sub: agent.id || agent._id,
    };
    const secret = this.configService.get('JWT_SECRET');
    const refreshSecret = this.configService.get('JWT_REFRESH_SECRET');
    const accessToken = this.jwtService.sign(payload, {
      secret: secret,
      expiresIn: '1d',
    });
    const refreshToken = this.jwtService.sign(payload, {
      secret: refreshSecret,
      expiresIn: '7d',
    });
    return { accessToken, refreshToken, ttl: 86400, ttlRefresh: 86400 * 7 };
  }
} 