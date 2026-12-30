import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDTO, SendOTPDTO, SignupDTO } from './dto/auth.dto';
import type { Response } from 'express';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '@/config/guards/jwt-auth.guard';
import { CurrentUser } from '@/config/decorators/current-user.decorator';
import type { IAuthUser } from '@/lib/interfaces/common.interace';

@ApiBearerAuth('access-token')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('send-otp')
  sendOTP(@Body() dto: SendOTPDTO) {
    return this.authService.sendOTP(dto);
  }

  @Post('signup')
  signup(@Body() dto: SignupDTO, @Res({ passthrough: true }) res: Response) {
    return this.authService.signup(dto, res);
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@Body() dto: LoginDTO, @Res({ passthrough: true }) res: Response) {
    return this.authService.login(dto, res);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(@CurrentUser() user: IAuthUser) {
    return this.authService.getMe(user);
  }
}
