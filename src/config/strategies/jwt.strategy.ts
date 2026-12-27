import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { DeviceInfo, User } from '@/modules/database/models';
import { UserStatus } from '@/lib/constant/enum';
import { IAuthUser, IJwtPayload } from '@/lib/interfaces/common.interace';
import { RESPONSE_MESSAGE } from '@/lib/constant/response-message.constant';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(@InjectModel(User) private readonly userModel: typeof User) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        ExtractJwt.fromAuthHeaderAsBearerToken(),

        (req: Request): string | null => {
          const key = process.env.JWT_ACCESS_KEY!;
          const token = req?.cookies?.[key];
          if (!token || token === 'undefined' || token === 'null') {
            return null;
          }

          return token;
        },
      ]),
      secretOrKey: String(process.env.JWT_ACCESS_SECRET),
      ignoreExpiration: false,
    });
  }

  async validate(payload: IJwtPayload): Promise<IAuthUser> {
    try {
      const user = await this.userModel.findByPk(payload.userId, {
        attributes: ['id', 'email', 'status'],
        include: [
          {
            model: DeviceInfo,
            where: { deviceId: payload.deviceId },
            attributes: ['id', 'deviceId'],
          },
        ],
      });

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      if (user.status === UserStatus.IN_ACTIVE) {
        throw new UnauthorizedException(RESPONSE_MESSAGE.ACCOUNT_INACTIVE);
      }

      if (!user.devices || user.devices.length === 0) {
        throw new UnauthorizedException(RESPONSE_MESSAGE.SESSION_OVER);
      }

      return {
        id: user.id,
        email: user.email,
        deviceId: payload.deviceId,
      };
    } catch (error) {
      throw error;
    }
  }
}
