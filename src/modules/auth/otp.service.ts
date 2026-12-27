import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { RedisService } from '../redis/redis.service';
import { randomInt } from 'node:crypto';

@Injectable()
export class OTPService {
  private readonly OTP_TTL = 300; // 5 min
  private readonly COOLDOWN = 60; // 1 min
  private readonly MAX_ATTEMPTS = 5;
  constructor(private readonly redisService: RedisService) {}

  private getOtpKey(identifier: string) {
    return `otp:${identifier}`;
  }

  private getCooldownKey(identifier: string) {
    return `otp:cooldown:${identifier}`;
  }

  private getAttemptsKey(identifier: string) {
    return `otp:attempts:${identifier}`;
  }

  private generateOtp(length = 6): string {
    if (!Number.isInteger(length) || length < 1 || length > 9) {
      throw new Error('Invalid OTP length');
    }

    const min = Math.pow(10, length - 1);
    const max = Math.pow(10, length);

    return randomInt(min, max).toString();
  }

  async sendOtp(identifier: string) {
    const redis = this.redisService.client;

    const cooldown = await redis.get(this.getCooldownKey(identifier));

    if (cooldown) {
      const ttl = await redis.ttl(this.getCooldownKey(identifier));

      throw new BadRequestException(
        `Please wait ${ttl} seconds before requesting another OTP.`,
      );
    }

    const otp = this.generateOtp();

    await redis.set(this.getOtpKey(identifier), otp, 'EX', this.OTP_TTL);

    await redis.set(this.getCooldownKey(identifier), '1', 'EX', this.COOLDOWN);

    return {
      otp, // remove in production
      expiresIn: this.OTP_TTL,
    };
  }

  async verifyOtp(
    identifier: string,
    otp: string,
    shouldDelete: boolean = true,
  ): Promise<boolean> {
    const redis = this.redisService.client;

    const attemptsKey = this.getAttemptsKey(identifier);

    const attempts = await redis.incr(attemptsKey);

    if (attempts === 1) {
      await redis.expire(attemptsKey, this.OTP_TTL);
    }

    if (attempts > this.MAX_ATTEMPTS) {
      throw new ForbiddenException('Too many verification attempts.');
    }

    const storedOtp = await redis.get(this.getOtpKey(identifier));

    if (!storedOtp) {
      throw new BadRequestException('OTP expired.');
    }

    if (storedOtp !== otp) {
      throw new BadRequestException('Invalid OTP.');
    }

    if (shouldDelete) {
      await redis.del(
        this.getOtpKey(identifier),
        this.getAttemptsKey(identifier),
        this.getCooldownKey(identifier),
      );
    }

    return true;
  }

  async resendOtp(identifier: string) {
    return this.sendOtp(identifier);
  }

  async clearOtp(identifier: string) {
    await this.redisService.client.del(
      this.getOtpKey(identifier),
      this.getAttemptsKey(identifier),
      this.getCooldownKey(identifier),
    );
  }

  async getRemainingTime(identifier: string) {
    return this.redisService.client.ttl(this.getOtpKey(identifier));
  }
}
