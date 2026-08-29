import {
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { PasswordService } from '../../../common/service/password.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { VisiteurRepository } from '../repository/visiteur.repository';
import { IGoogleTokenPayload } from 'src/shared/objects/token.object';
import { EventType } from 'src/common/cache/constants/event-type.constant';
import { ProducerService } from 'src/common/cache/services/producer.service';
import { HtmlGeneratorService } from 'src/common/html/html-generator.service';
import { VisiteurAuthService } from './visiteur-auth.service';

@Injectable()
export class VisiteurGoogleAuthService {
  private readonly logger = new Logger(VisiteurGoogleAuthService.name);

  constructor(
    private readonly visiteurRepository: VisiteurRepository,
    private readonly passwordService: PasswordService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly producerService: ProducerService,
    private readonly htmlGeneratorService: HtmlGeneratorService,
    private readonly visiteurAuthService: VisiteurAuthService,
  ) {}

  async googleFindOrCreate(user: IGoogleTokenPayload) {
    let foundVisiteur: any = await this.visiteurRepository.findByEmail(user.email);
    
    if (!foundVisiteur) {
      // Créer un visiteur avec les informations Google
      const randomPassword = Math.random().toString(36).slice(-10) + 'A1!';
      const visiteurData = {
        prenoms: user.firstName || 'Visiteur',
        nom: user.lastName || 'Google',
        email: user.email,
        phone: user.email, // Utiliser l'email comme contact temporaire
        password: await this.passwordService.hashPassword(randomPassword),
        enable: true,
        fromSocial: true,
        googleId: user.googleId,
        picture: user.picture,
      };
      foundVisiteur = await this.visiteurRepository.create(visiteurData as any);
      this.producerService.pushSubscriptionEvent(EventType.USER_CREATED, foundVisiteur);
      this.logger.log(`Nouveau visiteur créé via Google: ${foundVisiteur.email}`);
    } else {
      // Mettre à jour les informations Google si nécessaire
      if (!foundVisiteur.googleId && user.googleId) {
        foundVisiteur.googleId = user.googleId;
        foundVisiteur.picture = user.picture;
        foundVisiteur.fromSocial = true;
        await this.visiteurRepository.updateEntity(foundVisiteur._id.toString(), foundVisiteur);
        this.logger.log(`Visiteur existant lié à Google: ${foundVisiteur.email}`);
      }
    }
    
    return foundVisiteur;
  }

  async googleWebLogin(user: IGoogleTokenPayload) {
    this.logger.log(`Tentative de connexion Google pour: ${user.email}`);
    
    if (!user) {
      this.logger.error('[googleWebLogin] Invalid Google user data received');
      return this.htmlGeneratorService.generateErrorHtml('Invalid Google Infos');
    }

    try {
      let foundVisiteur: any = await this.googleFindOrCreate(user);

      this.logger.debug(`Ready to generate Visiteur Tokens`);

      // Utiliser le service d'authentification existant pour générer les tokens
      const tokens = this.generateTokens(foundVisiteur);

      foundVisiteur.lastConnexion = new Date();
      foundVisiteur.refreshToken = tokens.refreshToken;

      this.logger.debug(`Token generated and visiteur updated !`);

      await this.visiteurRepository.updateEntity(foundVisiteur._id.toString(), foundVisiteur);
      this.producerService.pushSubscriptionEvent(EventType.USER_CONNECTED, foundVisiteur);
      
      this.logger.log(`Connexion Google réussie pour: ${foundVisiteur.email}`);
      return this.htmlGeneratorService.generateSuccessHtml(foundVisiteur, tokens);
    } catch (error) {
      this.logger.error('[googleWebLogin] Error during Google visiteur creation', error);
      return this.htmlGeneratorService.generateErrorHtml('Error during Google visiteur creation');
    }
  }

  async googleApiLogin(user: IGoogleTokenPayload) {
    this.logger.log(`Tentative de connexion Google API pour: ${user.email}`);
    
    if (!user) {
      throw new UnauthorizedException('Invalid Google Infos');
    }

    let foundVisiteur: any = await this.googleFindOrCreate(user);
    this.logger.debug(`Ready to generate Visiteur Tokens`);
    
    // Utiliser le service d'authentification existant pour générer les tokens
    const tokens = this.generateTokens(foundVisiteur);
    
    foundVisiteur.lastConnexion = new Date();
    foundVisiteur.refreshToken = tokens.refreshToken;
    
    await this.visiteurRepository.updateEntity(foundVisiteur._id.toString(), foundVisiteur);
    this.producerService.pushSubscriptionEvent(EventType.USER_CONNECTED, foundVisiteur);
    
    this.logger.log(`Connexion Google API réussie pour: ${foundVisiteur.email}`);
    return tokens;
  }

  // Méthode pour lier un compte existant à Google
  async linkGoogleAccount(visiteurId: string, googleUser: IGoogleTokenPayload) {
    this.logger.log(`Tentative de liaison Google pour le visiteur: ${visiteurId}`);
    
    const visiteur = await this.visiteurRepository.findOne(visiteurId);
    if (!visiteur) {
      throw new UnauthorizedException('Visiteur non trouvé');
    }

    // Vérifier que l'email Google correspond à l'email du visiteur
    if (visiteur.email !== googleUser.email) {
      throw new UnauthorizedException('L\'email Google ne correspond pas à l\'email du compte');
    }

    // Mettre à jour les informations Google
    visiteur.googleId = googleUser.googleId;
    visiteur.picture = googleUser.picture;
    visiteur.fromSocial = true;

    await this.visiteurRepository.updateEntity(visiteurId, visiteur);
    
    this.logger.log(`Compte Google lié avec succès pour: ${visiteur.email}`);
    return { success: true, message: 'Compte Google lié avec succès' };
  }

  // Méthode pour délier un compte Google
  async unlinkGoogleAccount(visiteurId: string) {
    this.logger.log(`Tentative de déliaison Google pour le visiteur: ${visiteurId}`);
    
    const visiteur = await this.visiteurRepository.findOne(visiteurId);
    if (!visiteur) {
      throw new UnauthorizedException('Visiteur non trouvé');
    }

    // Supprimer les informations Google
    visiteur.googleId = undefined;
    visiteur.picture = undefined;
    visiteur.fromSocial = false;

    await this.visiteurRepository.updateEntity(visiteurId, visiteur);
    
    this.logger.log(`Compte Google délié avec succès pour: ${visiteur.email}`);
    return { success: true, message: 'Compte Google délié avec succès' };
  }

  private generateTokens(user: any) {
    const payload = {
      sub: user._id.toString(),
      userTypeGrade: 'visiteur',
      userTypeName: 'Visiteur',
      nom: user.nom,
      prenoms: user.prenoms,
      telephone: user.phone,
      email: user.email,
      compteVerifier: true,
    };

    const accessTokenTtl = 24 * 60 * 60; // 24 heures en secondes
    const refreshTokenTtl = 7 * 24 * 60 * 60; // 7 jours en secondes

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: accessTokenTtl,
    });

    const refreshToken = this.jwtService.sign(
      { sub: user._id.toString(), type: 'refresh' },
      {
        expiresIn: refreshTokenTtl,
      },
    );

    return {
      accessToken,
      refreshToken,
      ttl: accessTokenTtl,
      ttlRefresh: refreshTokenTtl,
    };
  }
}
