import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { OTPService } from './otp.service';
import { PassportModule } from '@nestjs/passport';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { JwtStrategy } from '@/config/strategies/jwt.strategy';
import { RefreshJwtStrategy } from '@/config/strategies/refresh-jwt.strategy';
import { AuthController } from './auth.controller';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_ACCESS_SECRET,
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    OTPService,
    JwtStrategy,
    RefreshJwtStrategy,
    JwtService,
  ],
  exports: [JwtStrategy, RefreshJwtStrategy, JwtService],
})
export class AuthModule {}
