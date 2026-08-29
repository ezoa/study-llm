import {
  BadRequestException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { VisiteurService } from './visiteur.service';
import { VisiteurLoginDto } from '../dto/request/visiteur-login.dto';
import { CreateVisiteurDto } from '../dto/request/create-visiteur.dto';
import { VisiteurOtpRequestDto, VisiteurOtpVerifyDto } from '../dto/request/visiteur-otp.dto';
import { VisiteurDto } from '../dto/response/visiteur.dto';
import { IToken, ITokenPayload } from '../../../shared/objects/token.object';
import { OtpService } from '../../../common/service/otp.service';
import { EmailService } from '../../../common/service/email.service';

@Injectable()
export class VisiteurAuthService {
  private readonly logger = new Logger(VisiteurAuthService.name);

  constructor(
    public readonly visiteurService: VisiteurService,
    private readonly jwtService: JwtService,
    private readonly otpService: OtpService,
    private readonly emailService: EmailService,
  ) {}

  private generateTokens(visiteur: VisiteurDto): IToken {
    const payload: ITokenPayload = {
      sub: visiteur.id,
      userTypeGrade: 'visiteur',
      userTypeName: 'Visiteur',
      nom: visiteur.nom,
      prenoms: visiteur.prenoms,
      telephone: visiteur.phone,
      email: visiteur.email,
      compteVerifier: true, // Pour les visiteurs, on considère le compte comme vérifié après création
    };

    const accessTokenTtl = 24 * 60 * 60; // 24 heures en secondes
    const refreshTokenTtl = 7 * 24 * 60 * 60; // 7 jours en secondes

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: accessTokenTtl,
    });

    const refreshToken = this.jwtService.sign(
      { sub: visiteur.id, type: 'refresh' }, 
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

  async login(loginDto: VisiteurLoginDto): Promise<{
    message: string;
    email: string;
  }> {
    this.logger.log(`Login attempt for visiteur: ${loginDto.email}`);

    if (!loginDto.email || !loginDto.password) {
      throw new BadRequestException('Email et mot de passe requis');
    }

    const visiteur = await this.visiteurService.validateVisiteur(
      loginDto.email,
      loginDto.password,
    );

    if (!visiteur) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }

    // Générer et envoyer l'OTP par email
    const otp = this.otpService.generateOtp(visiteur.email);
    const emailSent = await this.emailService.sendOtpEmail(
      visiteur.email,
      otp,
      `${visiteur.prenoms} ${visiteur.nom}`
    );

    if (!emailSent) {
      throw new BadRequestException('Erreur lors de l\'envoi de l\'email OTP');
    }

    this.logger.log(`OTP envoyé à ${visiteur.email} pour le visiteur ${visiteur.email}`);

    return {
      message: 'Code de vérification envoyé par email',
      email: visiteur.email,
    };
  }

  async register(createVisiteurDto: CreateVisiteurDto): Promise<{
    message: string;
    email: string;
  }> {
    this.logger.log(`Registration attempt for visiteur: ${createVisiteurDto.email}`);

    if (!createVisiteurDto.password) {
      throw new BadRequestException('Mot de passe requis pour l\'inscription');
    }

    // Créer le visiteur
    const visiteur = await this.visiteurService.create(createVisiteurDto);

    // Générer et envoyer l'OTP par email
    const otp = this.otpService.generateOtp(visiteur.email);
    const emailSent = await this.emailService.sendOtpEmail(
      visiteur.email,
      otp,
      `${visiteur.prenoms} ${visiteur.nom}`
    );

    if (!emailSent) {
      throw new BadRequestException('Erreur lors de l\'envoi de l\'email OTP');
    }

    this.logger.log(`OTP envoyé à ${visiteur.email} pour le visiteur ${visiteur.email}`);

    return {
      message: 'Code de vérification envoyé par email',
      email: visiteur.email,
    };
  }

  async verifyOtp(otpVerifyDto: VisiteurOtpVerifyDto): Promise<{
    token: IToken;
    visiteur: VisiteurDto;
  }> {
    this.logger.log(`OTP verification attempt for visiteur: ${otpVerifyDto.email}`);

    // Valider l'OTP
    const validation = this.otpService.validateOtp(otpVerifyDto.email, otpVerifyDto.otp);
    
    if (!validation.valid) {
      throw new UnauthorizedException(validation.message || 'OTP invalide');
    }

    // Récupérer le visiteur
    const visiteur = await this.visiteurService.findByEmail(otpVerifyDto.email);
    
    if (!visiteur) {
      throw new UnauthorizedException('Visiteur non trouvé');
    }

    // Générer les tokens
    const token = this.generateTokens(visiteur);

    this.logger.log(`Visiteur ${visiteur.email} logged in successfully with OTP`);

    return {
      token,
      visiteur,
    };
  }

  async resendOtp(otpRequestDto: VisiteurOtpRequestDto): Promise<{
    message: string;
    email: string;
  }> {
    this.logger.log(`Resend OTP request for visiteur: ${otpRequestDto.email}`);

    // Vérifier que le visiteur existe
    const visiteur = await this.visiteurService.findByEmail(otpRequestDto.email);
    
    if (!visiteur) {
      throw new UnauthorizedException('Visiteur non trouvé');
    }

    // Supprimer l'ancien OTP s'il existe
    this.otpService.removeOtp(otpRequestDto.email);

    // Générer et envoyer un nouveau OTP
    const otp = this.otpService.generateOtp(visiteur.email);
    const emailSent = await this.emailService.sendOtpEmail(
      visiteur.email,
      otp,
      `${visiteur.prenoms} ${visiteur.nom}`
    );

    if (!emailSent) {
      throw new BadRequestException('Erreur lors de l\'envoi de l\'email OTP');
    }

    this.logger.log(`Nouvel OTP envoyé à ${visiteur.email}`);

    return {
      message: 'Nouveau code de vérification envoyé par email',
      email: visiteur.email,
    };
  }

  async refreshToken(refreshToken: string): Promise<{ token: IToken }> {
    try {
      // Vérifier et décoder le refresh token
      const decoded = this.jwtService.verify(refreshToken);
      
      if (decoded.type !== 'refresh') {
        throw new UnauthorizedException('Token de rafraîchissement invalide');
      }

      const visiteur = await this.visiteurService.findOne(decoded.sub);
      
      if (!visiteur) {
        throw new UnauthorizedException('Visiteur non trouvé');
      }

      // Générer de nouveaux tokens
      const token = this.generateTokens(visiteur);

      this.logger.log(`Token refreshed for visiteur: ${visiteur.email}`);

      return { token };
    } catch (error) {
      throw new UnauthorizedException('Token de rafraîchissement invalide ou expiré');
    }
  }
}
