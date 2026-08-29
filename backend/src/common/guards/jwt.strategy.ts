import { Injectable, Logger, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  private readonly logger = new Logger(JwtStrategy.name);
  
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET,
    });
  }

  // Validation method called after token signature is verified
  async validate(payload: any) {

    this.logger.log(`** Protected resources; check for Authorization ${JSON.stringify(payload)} ** `)
    if (!payload || !payload.sub) {
      throw new UnauthorizedException('Invalid token');
    }

    return {
        id : payload.sub,
        type : payload.type,
        isAdminAgency : payload.isAdminAgency,
        contact : payload.contact,
        agency : payload.agency
    };
  }
}
