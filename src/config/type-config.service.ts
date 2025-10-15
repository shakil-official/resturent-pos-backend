import { ConfigService } from '@nestjs/config';
import { ConfigType } from './config.type';

export class TypeConfigService extends ConfigService<ConfigType> {}
