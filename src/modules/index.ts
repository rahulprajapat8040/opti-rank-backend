import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { OrganizationModule } from './organizations/organization.module';
import { RedisModule } from './redis/redis.module';

export const Modules = [
  DatabaseModule,
  RedisModule,
  AuthModule,
  OrganizationModule,
];
