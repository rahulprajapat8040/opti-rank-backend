import { Global, Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { models } from './models';

@Global()
@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      uri: process.env.DB_URL,
      autoLoadModels: true,
      synchronize: true,
      logging: false,
      sync: { alter: true },
      models: models,
      define: { freezeTableName: true, timestamps: true },
    }),
    SequelizeModule.forFeature(models),
  ],
  exports: [SequelizeModule],
})
export class DatabaseModule {}
