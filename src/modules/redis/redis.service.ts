import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private readonly redis: Redis;

  constructor() {
    const redisUrl = process.env.REDIS_URL;

    if (redisUrl) {
      this.redis = new Redis(redisUrl);
    } else {
      this.redis = new Redis({
        host: process.env.REDIS_HOST!,
        port: Number(process.env.REDIS_PORT!),
        password: process.env.REDIS_PASSWORD! || undefined,

        maxRetriesPerRequest: null,

        enableReadyCheck: true,

        retryStrategy: (times) => {
          return Math.min(times * 100, 3000);
        },
      });
    }
    this.registerEvents();
  }

  private registerEvents() {
    this.redis.on('connect', () => {
      this.logger.log('Redis connection established');
    });

    this.redis.on('ready', () => {
      this.logger.log('Redis is ready');
    });

    this.redis.on('error', (error) => {
      this.logger.error('Redis error', error.stack);
    });

    this.redis.on('close', () => {
      this.logger.warn('Redis connection closed');
    });

    this.redis.on('reconnecting', () => {
      this.logger.warn('Redis reconnecting...');
    });
  }

  get client(): Redis {
    return this.redis;
  }

  async ping(): Promise<string> {
    return this.redis.ping();
  }

  async onModuleInit() {
    await this.redis.ping();

    this.logger.log('Redis initialized successfully');
  }

  async onModuleDestroy() {
    await this.redis.quit();

    this.logger.log('Redis connection closed gracefully');
  }
}
