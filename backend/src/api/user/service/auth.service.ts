import {
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PasswordService } from '../../../common/service/password.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { LoginDto, OtpDto } from '../dto/request/login.dto';
import { UserEntity } from '../model/user.model';
import { TokenObject } from '../../../common/objects/token.object';
import { UserRepository } from '../repository/user.repository';
import { IGoogleTokenPayload } from 'src/shared/objects/token.object';
import { EventType } from 'src/common/cache/constants/event-type.constant';
import { ProducerService } from 'src/common/cache/services/producer.service';
import { HtmlGeneratorService } from 'src/common/html/html-generator.service';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private userRepository: UserRepository,
    private readonly jwtService: JwtService,
    private readonly passwordService: PasswordService,
    private readonly configService: ConfigService,
    private readonly producerService: ProducerService,
    private readonly htmlGeneratorService: HtmlGeneratorService,
  ) { }


  async googleFindOrCreate(user: IGoogleTokenPayload) {
    let foundUser: any = await this.userRepository.findByEmail(user.email);
    if (!foundUser) {
      const userDto = await this.userRepository.createFromSocial({
        email: user.email,
        lastName: user.lastName,
        firstName: user.firstName,
      });
      foundUser = userDto;
      this.producerService.pushSubscriptionEvent(EventType.USER_CREATED, userDto);
    }

    return foundUser;
  }


  async googleWebLogin(user: IGoogleTokenPayload) {
    this.logger.log(user);
    if (!user) {
      this.logger.error('[googleWebLogin] Invalid Google user data received');
      // Retourner une page HTML d'erreur
      return this.htmlGeneratorService.generateErrorHtml('Invalid Google Infos');
    }

    try {

      let foundUser: any = await this.googleFindOrCreate(user);

      this.logger.debug(` Ready to generate User Tokens `);

      const tokens = this.generateTokens(foundUser);

      foundUser.lastConnexion = new Date();
      foundUser.refreshToken = tokens.refreshToken;

      this.logger.debug(` Token generated and user updated ! `);

      await this.userRepository.updateEntity(foundUser._id.toString(), foundUser);
      this.producerService.pushSubscriptionEvent(EventType.USER_CONNECTED, foundUser);
      return this.htmlGeneratorService.generateSuccessHtml(foundUser, tokens);
    } catch (error) {
      this.logger.error('[googleWebLogin] Error during Google user creation', error);
      return this.htmlGeneratorService.generateErrorHtml('Error during Google user creation');
    }
  }


  async login(loginDto: LoginDto) {
    this.logger.log(` *** Login Process started  *** `);
    const existingUser = await this.userRepository.findByContact(
      loginDto.contact,
    );

    this.logger.debug(` Existing User : ${JSON.stringify(existingUser)}`);

    if (!existingUser) {
      throw new NotFoundException(
        'Connexion impossible, informations incorrectes !',
      );
    }

    if (
      !(await this.passwordService.comparePasswords(
        loginDto.password,
        existingUser.password,
      ))
    ) {
      throw new UnauthorizedException(`le mot de passe est incorrect`);
    }

    this.logger.debug(` Ready to generate User Tokens `);

    const tokens = this.generateTokens(existingUser);

    existingUser.lastConnexion = new Date();
    existingUser.refreshToken = tokens.refreshToken;

    this.logger.debug(` Token generated and user updated ! `);

    await this.userRepository.updateEntity(
      existingUser._id.toString(),
      existingUser,
    );
    return tokens;
  }

  async checkOtp(otp: OtpDto) {
    this.logger.log(` *** OTP Process started  *** `);
    const existingUser = await this.userRepository.findByContact(otp.contact);

    this.logger.debug(` Existing User : ${JSON.stringify(existingUser)}`);

    if (!existingUser) {
      throw new NotFoundException(
        'Connexion impossible, informations incorrectes !',
      );
    }
    existingUser.active = true;
    await this.userRepository.updateEntity(
      existingUser._id.toString(),
      existingUser,
    );
  }

  generateTokens(user: UserEntity): TokenObject {
    const payload = {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      contact: user.contact,
      sub: user._id,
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
