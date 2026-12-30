import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Controller()
export class AppController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  getHello() {
    const port = this.configService.get<number>('PORT');
    const databaseUrl = this.configService.get<string>('DATABASE_URL');

    return {
      port: port,
      databaseUrl: databaseUrl,
      nodeENV: this.configService.get<string>('NODE_ENV'),
    };
  }
}
