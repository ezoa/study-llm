import { Injectable, Logger, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { PasswordService } from "../../../common/service/password.service";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { LoginAdminDto } from "../dto/request/login-admin.dto";
import { AdminRepository } from "../repository/admin.repository";
import { AdminEntity } from "../model/admin.model";
import { TokenObject } from "../../../common/objects/token.object";

@Injectable()
export class AuthAdminService {
    private readonly logger = new Logger(AuthAdminService.name);

    constructor(
        private readonly adminRepository: AdminRepository,
        private readonly jwtService: JwtService,
        private readonly passwordService: PasswordService,
        private readonly configService : ConfigService
    ) {}


    async login(loginDto : LoginAdminDto) {
        const existingAdmin = await this.adminRepository.findByEmail(loginDto.email);
    
        if (!existingAdmin) {
            throw new NotFoundException("Connexion impossible, informations incorrectes !");
        }
         if (!await this.passwordService.comparePasswords(loginDto.password, existingAdmin.password)) {
            throw new UnauthorizedException(`le mot de passe est incorrect`);
        }

        const tokens = this.generateTokens(existingAdmin);

        existingAdmin.lastConnexion = new Date();
        existingAdmin.refreshToken = tokens.refreshToken;
        
        await this.adminRepository.updateEntity(existingAdmin.id, existingAdmin);
        return tokens;
    }



     generateTokens(admin :  AdminEntity) : TokenObject {
        const payload = { type: "admin",  username: admin.firstName,
            lastName : admin.lastName,
            firstName : admin.firstName,
            email : admin.email, sub: admin._id };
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
    
        return { accessToken, refreshToken, ttl : 900 , ttlRefresh : 900*7  };
    }

}