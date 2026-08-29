import { Injectable, Logger, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { PasswordService } from "../../../common/service/password.service";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { LoginDto } from "../dto/request/login.dto";
import { UserEntity } from "../model/user.model";
import { TokenObject } from "../../../common/objects/token.object";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

@Injectable()
export class AuthService {
    private readonly logger = new Logger(AuthService.name);

    constructor(
        @InjectRepository(UserEntity)
        private userRepository : Repository<UserEntity>,
        private readonly jwtService: JwtService,
        private readonly passwordService: PasswordService,
        private readonly configService : ConfigService
    ) {}

    async getByContact(contact : string) {
        return await this.userRepository.findOne({ where : { contact : contact } });
      }
    

    async login(loginDto : LoginDto) {
        this.logger.log(` *** Login Process started  *** `)
        const existingUser = await this.getByContact(loginDto.contact);

        this.logger.debug(` Existing User : ${JSON.stringify(existingUser)}`);
    
        if (!existingUser) {
            throw new NotFoundException("Connexion impossible, informations incorrectes !");
        }
         if (!await this.passwordService.comparePasswords(loginDto.password, existingUser.password)) {
            throw new UnauthorizedException(`le mot de passe est incorrect`);
        }

        this.logger.debug(` Ready to generate User Tokens `);
    
        const tokens = this.generateTokens(existingUser);

        existingUser.lastConnexion = new Date();
        existingUser.refreshToken = tokens.refreshToken;
        
        this.logger.debug(` Token generated and user updated ! `);

        await this.userRepository.save(existingUser);
        return tokens;
    }



     generateTokens(user :  UserEntity) : TokenObject {
        const payload = { username: user.firstName, email : user.email, contact : user.contact, sub: user.id };
        const secret  = this.configService.get("JWT_SECRET")
        const refreshSecret  = this.configService.get("JWT_REFRESH_SECRET")
        const accessToken = this.jwtService.sign(payload, {
          secret: secret,
          expiresIn: '15m',         
        });
    
        const refreshToken = this.jwtService.sign(payload, {
          secret: refreshSecret, 
          expiresIn: '7d',     
        });
    
        return { accessToken, refreshToken, ttl : 900 };
    }

}