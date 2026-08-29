import { Injectable, Logger, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { PasswordService } from "./password.service";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { LoginDto } from "../dto/request/login.dto";
import { UserRepository } from "../repository/user.repository";
import { UserEntity } from "../model/user.model";
import { TokenObject } from "../object/token.object";

@Injectable()
export class AuthService {
    private readonly logger = new Logger(AuthService.name);

    constructor(
        private readonly userRepository: UserRepository,
        private readonly jwtService: JwtService,
        private readonly passwordService: PasswordService,
        private readonly configService : ConfigService
    ) {}


    async login(loginDto : LoginDto) {
        const existingUser = await this.userRepository.findByEmail(loginDto.email);
    
        if (!existingUser) {
            throw new NotFoundException("Connexion impossible, informations incorrectes !");
        }
         if (!await this.passwordService.comparePasswords(loginDto.password, existingUser.password)) {
            throw new UnauthorizedException(`le mot de passe est incorrect`);
        }

        const tokens = this.generateTokens(existingUser);

        existingUser.lastConnexion = new Date();
        existingUser.refreshToken = tokens.refreshToken;
        
        await this.userRepository.updateEntity(existingUser.id, existingUser);
        return tokens;
    }



     generateTokens(user :  UserEntity) : TokenObject {
        const payload = { username: user.firstName, email : user.email, sub: user._id };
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