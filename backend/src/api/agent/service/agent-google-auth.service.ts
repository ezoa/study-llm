import {
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { PasswordService } from '../../../common/service/password.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { AgentRepository } from '../repository/agent.repository';
import { IGoogleTokenPayload } from 'src/shared/objects/token.object';
import { EventType } from 'src/common/cache/constants/event-type.constant';
import { ProducerService } from 'src/common/cache/services/producer.service';
import { HtmlGeneratorService } from 'src/common/html/html-generator.service';
import { AgentAuthService } from './agent-auth.service';

@Injectable()
export class AgentGoogleAuthService {
  private readonly logger = new Logger(AgentGoogleAuthService.name);

  constructor(
    private readonly agentRepository: AgentRepository,
    private readonly passwordService: PasswordService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly producerService: ProducerService,
    private readonly htmlGeneratorService: HtmlGeneratorService,
    private readonly agentAuthService: AgentAuthService,
  ) {}

  async googleFindOrCreate(user: IGoogleTokenPayload) {
    let foundAgent: any = await this.agentRepository.findByEmail(user.email);
    
    if (!foundAgent) {
      // Créer un agent avec les informations Google
      const randomPassword = Math.random().toString(36).slice(-10) + 'A1!';
      const agentData = {
        prenom: user.firstName || 'Agent',
        nom: user.lastName || 'Google',
        email: user.email,
        phone: user.email, // Utiliser l'email comme contact temporaire
        password: await this.passwordService.hashPassword(randomPassword),
        enable: true,
        is_admin: false,
        fromSocial: true,
        googleId: user.googleId,
        picture: user.picture,
      };
      foundAgent = await this.agentRepository.create(agentData as any);
      this.producerService.pushSubscriptionEvent(EventType.USER_CREATED, foundAgent);
      this.logger.log(`Nouvel agent créé via Google: ${foundAgent.email}`);
    } else {
      // Mettre à jour les informations Google si nécessaire
      if (!foundAgent.googleId && user.googleId) {
        foundAgent.googleId = user.googleId;
        foundAgent.picture = user.picture;
        foundAgent.fromSocial = true;
        await this.agentRepository.updateEntity(foundAgent._id.toString(), foundAgent);
        this.logger.log(`Agent existant lié à Google: ${foundAgent.email}`);
      }
    }
    
    return foundAgent;
  }

  async googleWebLogin(user: IGoogleTokenPayload) {
    this.logger.log(`Tentative de connexion Google pour l'agent: ${user.email}`);
    
    if (!user) {
      this.logger.error('[googleWebLogin] Invalid Google user data received');
      return this.htmlGeneratorService.generateErrorHtml('Invalid Google Infos');
    }

    try {
      let foundAgent: any = await this.googleFindOrCreate(user);

      this.logger.debug(`Ready to generate Agent Tokens`);

      // Utiliser le service d'authentification existant pour générer les tokens
      const tokens = this.generateTokens(foundAgent);

      foundAgent.lastConnexion = new Date();
      foundAgent.refreshToken = tokens.refreshToken;

      this.logger.debug(`Token generated and agent updated !`);

      await this.agentRepository.updateEntity(foundAgent._id.toString(), foundAgent);
      this.producerService.pushSubscriptionEvent(EventType.USER_CONNECTED, foundAgent);
      
      this.logger.log(`Connexion Google réussie pour l'agent: ${foundAgent.email}`);
      return this.htmlGeneratorService.generateSuccessHtml(foundAgent, tokens);
    } catch (error) {
      this.logger.error('[googleWebLogin] Error during Google agent creation', error);
      return this.htmlGeneratorService.generateErrorHtml('Error during Google agent creation');
    }
  }

  async googleApiLogin(user: IGoogleTokenPayload) {
    this.logger.log(`Tentative de connexion Google API pour l'agent: ${user.email}`);
    
    if (!user) {
      throw new UnauthorizedException('Invalid Google Infos');
    }

    let foundAgent: any = await this.googleFindOrCreate(user);
    this.logger.debug(`Ready to generate Agent Tokens`);
    
    // Utiliser le service d'authentification existant pour générer les tokens
    const tokens = this.generateTokens(foundAgent);
    
    foundAgent.lastConnexion = new Date();
    foundAgent.refreshToken = tokens.refreshToken;
    
    await this.agentRepository.updateEntity(foundAgent._id.toString(), foundAgent);
    this.producerService.pushSubscriptionEvent(EventType.USER_CONNECTED, foundAgent);
    
    this.logger.log(`Connexion Google API réussie pour l'agent: ${foundAgent.email}`);
    return tokens;
  }

  // Méthode pour lier un compte existant à Google
  async linkGoogleAccount(agentId: string, googleUser: IGoogleTokenPayload) {
    this.logger.log(`Tentative de liaison Google pour l'agent: ${agentId}`);
    
    const agent = await this.agentRepository.findOne(agentId);
    if (!agent) {
      throw new UnauthorizedException('Agent non trouvé');
    }

    // Vérifier que l'email Google correspond à l'email de l'agent
    if (agent.email !== googleUser.email) {
      throw new UnauthorizedException('L\'email Google ne correspond pas à l\'email du compte');
    }

    // Mettre à jour les informations Google
    agent.googleId = googleUser.googleId;
    agent.picture = googleUser.picture;
    agent.fromSocial = true;

    await this.agentRepository.updateEntity(agentId, agent);
    
    this.logger.log(`Compte Google lié avec succès pour l'agent: ${agent.email}`);
    return { success: true, message: 'Compte Google lié avec succès' };
  }

  // Méthode pour délier un compte Google
  async unlinkGoogleAccount(agentId: string) {
    this.logger.log(`Tentative de déliaison Google pour l'agent: ${agentId}`);
    
    const agent = await this.agentRepository.findOne(agentId);
    if (!agent) {
      throw new UnauthorizedException('Agent non trouvé');
    }

    // Supprimer les informations Google
    agent.googleId = undefined;
    agent.picture = undefined;
    agent.fromSocial = false;

    await this.agentRepository.updateEntity(agentId, agent);
    
    this.logger.log(`Compte Google délié avec succès pour l'agent: ${agent.email}`);
    return { success: true, message: 'Compte Google délié avec succès' };
  }

  private generateTokens(user: any) {
    const payload = {
      sub: user._id.toString(),
      userTypeGrade: 'agent',
      userTypeName: 'Agent',
      nom: user.nom,
      prenom: user.prenom,
      telephone: user.phone,
      email: user.email,
      compteVerifier: true,
      is_admin: user.is_admin || false,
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
