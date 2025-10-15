import { Injectable } from '@nestjs/common';
// import { ConfigService } from '@nestjs/config';
// import { ConfigType } from './config/config.type';
import { AppConfig } from './config/app.config';
import { TypeConfigService } from './config/type-config.service';

@Injectable()
export class AppService {
  constructor(private readonly configService: TypeConfigService) {}
  getHello(): string {
    const prefix = this.configService.get<AppConfig>('app')?.messagePrefix;
    return `${prefix} ---Hello World!`;
  }
}
