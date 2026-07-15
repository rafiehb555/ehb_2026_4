import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import type { FranchiseOwnerRole } from '@ehb-franchises/types';

/**
 * JWT payload for a franchise-owner session.
 *  sub   — EHB user id (matches franchises.owner_id)
 *  role  — the level of the franchise they own, drives dashboard routing + guards
 */
export interface FranchiseJwtPayload {
  sub: string;
  email: string;
  role: FranchiseOwnerRole;
  franchise_id: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
    });
  }

  validate(payload: FranchiseJwtPayload): FranchiseJwtPayload {
    return payload;
  }
}
