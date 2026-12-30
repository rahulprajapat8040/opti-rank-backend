import {
  BadRequestException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { DeviceInfo, User } from '../database/models';
import { JwtService } from '@nestjs/jwt';
import { OTPService } from './otp.service';
import { LoginDTO, SendOTPDTO, SignupDTO } from './dto/auth.dto';
import { responseSender } from '@/lib/helper/function.helper';
import { RESPONSE_MESSAGE } from '@/lib/constant/response-message.constant';
import * as argon2 from 'argon2';
import { Sequelize } from 'sequelize-typescript';
import { Response } from 'express';
import { AuthType } from '@/lib/constant/enum';
import { IAuthUser } from '@/lib/interfaces/common.interace';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User) private readonly userModel: typeof User,
    @InjectModel(DeviceInfo)
    private readonly deviceInfoModel: typeof DeviceInfo,
    private readonly otpService: OTPService,
    private readonly jwtService: JwtService,
    private readonly sequelize: Sequelize,
  ) {}

  async sendOTP(dto: SendOTPDTO) {
    const { email, authType } = dto;

    // If sending OTP for login find the user account
    if (authType === AuthType.LOGIN) {
      const isExist = await this.findByEmail(email);
      if (!isExist) {
        throw new NotFoundException(RESPONSE_MESSAGE.EMAIL_NOT_FOUND);
      }
    }

    const res = await this.otpService.sendOtp(email);

    // PENDING: Send OTP to user email via email service

    return responseSender(
      RESPONSE_MESSAGE.OTP_SENT,
      HttpStatus.CREATED,
      true,
      res,
    );
  }

  async signup(dto: SignupDTO, response: Response) {
    const {
      deviceId,
      deviceName,
      deviceToken,
      deviceType,
      browserName,
      email,
      password,
      name,
      otp,
    } = dto;

    // velidate otp
    await this.otpService.verifyOtp(email, otp);

    // Check if user exist throw error
    const isExist = await this.findByEmail(email);

    if (isExist) {
      throw new BadRequestException(RESPONSE_MESSAGE.EMAIL_USED);
    }

    const hash = await argon2.hash(password);

    // Create user account with a transaction so if anything fail get rollback
    const res = await this.sequelize.transaction(async (tx) => {
      const user = await this.userModel.create(
        { name, email, password: hash },
        { transaction: tx },
      );

      // Generate access and refresh tokens
      const { accessToken, refreshToken } = await this.generateToken({
        userId: user.id,
        deviceId,
      });

      const refreshHash = await argon2.hash(refreshToken);

      await this.deviceInfoModel.create(
        {
          deviceId,
          deviceToken,
          deviceName,
          otp,
          browserName,
          deviceType,
          userId: user.id,
          refreshHash,
        },
        { transaction: tx },
      );

      return { accessToken, refreshToken };
    });

    // Save generated tokens in cookies
    this.saveAuthCookies(response, {
      accessToken: res.accessToken,
      refreshToken: res.refreshToken,
    });

    return responseSender(
      RESPONSE_MESSAGE.ACCOUNT_CREATED,
      HttpStatus.CREATED,
      true,
      res,
    );
  }

  async login(dto: LoginDTO, response: Response) {
    const {
      deviceId,
      deviceName,
      deviceToken,
      deviceType,
      browserName,
      email,
      password,
    } = dto;

    // Check if user exist throw error
    const user = await this.findByEmail(email);

    if (!user) {
      throw new BadRequestException(RESPONSE_MESSAGE.INVALID_CREDENTIAL);
    }

    const hash = await argon2.verify(
      user.password || process.env.DUMMY_PASSWORD!,
      password,
    );

    if (!hash) {
      throw new BadRequestException(RESPONSE_MESSAGE.INVALID_CREDENTIAL);
    }

    // Generate access and refresh tokens
    const { accessToken, refreshToken } = await this.generateToken({
      userId: user.id,
      deviceId,
    });

    const refreshHash = await argon2.hash(refreshToken);

    const device = await this.deviceInfoModel.findOne({
      where: { userId: user.id, deviceId },
    });

    if (device) {
      await device.update({ deviceToken, refreshHash });
    } else {
      await this.deviceInfoModel.create({
        deviceId,
        deviceToken,
        deviceName,
        browserName,
        deviceType,
        userId: user.id,
        refreshHash,
      });
    }

    // Save generated tokens in cookies
    this.saveAuthCookies(response, {
      accessToken: accessToken,
      refreshToken: refreshToken,
    });

    return responseSender(RESPONSE_MESSAGE.LOGGED_IN, HttpStatus.OK, true, {
      accessToken,
      refreshToken,
    });
  }

  async getMe(user: IAuthUser) {
    const res = await this.findByEmail(user.email);

    if (!res) {
      throw new NotFoundException(RESPONSE_MESSAGE.ACCOUNT_NOT_FOUND);
    }
    return responseSender(
      RESPONSE_MESSAGE.DATA_FETCHED,
      HttpStatus.OK,
      true,
      res,
    );
  }

  private async findByEmail(email: string) {
    const res = await this.userModel.findOne({ where: { email } });
    return res;
  }

  private async generateToken({
    userId,
    deviceId,
  }: {
    userId: string;
    deviceId: string;
  }) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        { userId, deviceId },
        { secret: process.env.JWT_ACCESS_SECRET, expiresIn: '1d' },
      ),
      this.jwtService.signAsync(
        { userId, deviceId },
        { secret: process.env.JWT_ACCESS_SECRET, expiresIn: '15d' },
      ),
    ]);
    return { accessToken, refreshToken };
  }

  private async saveAuthCookies(
    res: Response,
    tokens: { accessToken: string; refreshToken: string },
  ) {
    res.cookie(process.env.JWT_ACCESS_KEY!, tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      // maxAge: 15 * 60 * 1000, // 15 minutes
      maxAge: 7 * 24 * 60 * 60 * 1000,

      path: '/',
    });
    res.cookie(process.env.JWT_REFRESH_KEY!, tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });
  }
}
