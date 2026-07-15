import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface JwtPayload {
  sub: string;
  email: string;
  token_version: number;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    private readonly usersService: UsersService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
    });
  }

  async validate(payload: JwtPayload) {
    // Reject tokens whose subject isn't a valid UUID (e.g. stale JWTs issued
    // under the old Mongo ObjectId scheme) before they reach Prisma, which
    // would otherwise throw a 500 on the UUID column instead of a clean 401.
    if (!UUID_RE.test(payload.sub ?? '')) {
      throw new UnauthorizedException('Invalid session — please log in again');
    }
    const user = await this.usersService.findById(payload.sub);
    if (!user || !user.is_active) {
      throw new UnauthorizedException('User not found or inactive');
    }
    if (user.token_version !== payload.token_version) {
      throw new UnauthorizedException('Session revoked — please log in again');
    }
    return user;
  }
}
