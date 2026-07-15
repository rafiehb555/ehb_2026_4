import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { RolesGuard } from './roles.guard';
import { EhbClientService } from './ehb-client.service';
import { FranchiseModule } from '../franchise/franchise.module';

@Module({
  imports: [
    FranchiseModule,
    PassportModule,
    HttpModule.register({ timeout: 10_000, maxRedirects: 3 }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow<string>('JWT_SECRET'),
        signOptions: { expiresIn: config.get<string>('JWT_EXPIRES_IN', '7d') },
      }),
    }),
  ],
  providers: [AuthService, JwtStrategy, RolesGuard, EhbClientService],
  controllers: [AuthController],
  exports: [JwtModule, AuthService, RolesGuard],
})
export class AuthModule {}
