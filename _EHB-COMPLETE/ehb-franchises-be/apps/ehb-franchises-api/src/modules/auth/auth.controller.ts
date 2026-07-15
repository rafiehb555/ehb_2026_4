import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { IsEmail, IsString, IsNotEmpty, MinLength } from 'class-validator';
import { Request } from 'express';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import type { FranchiseJwtPayload } from './jwt.strategy';

export class EhbCallbackDto {
  @IsString() @IsNotEmpty()
  ehb_token: string;
}

export class PasswordLoginDto {
  @IsEmail()
  email: string;

  @IsString() @IsNotEmpty()
  password: string;
}

export class ChangePasswordDto {
  @IsString() @IsNotEmpty()
  current_password: string;

  @IsString() @MinLength(8)
  new_password: string;
}

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('ehb-callback')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'EHB SSO callback — exchange an EHB token for a franchise-owner JWT (owner_id-based assignment path).',
  })
  ehbCallback(@Body() dto: EhbCallbackDto) {
    return this.authService.ehbCallback(dto.ehb_token);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Password login for franchise owners who came in through the purchase flow. Returns must_change_password=true when the password is still the temp one minted by admin.',
  })
  login(@Body() dto: PasswordLoginDto) {
    return this.authService.login(dto.email, dto.password);
  }

  @Post('change-password')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Rotate the password of the currently logged-in franchise owner. Clears must_change_password.',
  })
  changePassword(@Req() req: Request, @Body() dto: ChangePasswordDto) {
    const user = req.user as FranchiseJwtPayload;
    return this.authService.changePassword(user.franchise_id, dto.current_password, dto.new_password);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Current franchise-owner session' })
  getMe(@Req() req: Request) {
    return this.authService.getMe(req.user as FranchiseJwtPayload);
  }
}
