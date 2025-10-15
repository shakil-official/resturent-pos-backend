import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { AppConfig } from './app.config';

import * as Joi from 'joi';
import { AuthConfig } from './auth.config';

export interface ConfigType {
  app: AppConfig;
  database: TypeOrmModuleOptions;
  auth: AuthConfig;
}

export const appConfigSchema = Joi.object({
  // APP_MESSAGE_PREFIX: Joi.string().default('Hello'),
  DATABASE_HOST: Joi.string().default('localhost'),
  DATABASE_PORT: Joi.string().default(5432),
  DATABASE_USER: Joi.string().required(),
  DATABASE_PASSWORD: Joi.string().required(),
  DATABASE_NAME: Joi.string().required(),
  // DB_SYNC: Joi.number().valid(0, 1),
  JWT_SECRET: Joi.string().required(),
  JWT_EXPIRES_IN: Joi.string().required(),
});
