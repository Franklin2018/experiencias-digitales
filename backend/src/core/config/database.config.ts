import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmOptionsFactory, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { join } from 'path';

@Injectable()
export class DatabaseConfig implements TypeOrmOptionsFactory {
  constructor(private readonly configService: ConfigService) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: 'mariadb',
      host: this.configService.get<string>('DB_HOST'),
      port: this.configService.get<number>('DB_PORT'),
      username: this.configService.get<string>('DB_USERNAME'),
      password: this.configService.get<string>('DB_PASSWORD'),
      database: this.configService.get<string>('DB_DATABASE'),
      entities: [join(__dirname, '..', '**', '*.entity{.ts,.js}')],
      synchronize: this.configService.get<boolean>('DB_SYNCHRONIZE') || false,
      logging: this.configService.get<boolean>('DB_LOGGING') || false,
      migrations: [join(__dirname, '..', 'core', 'config', 'migrations', '*{.ts,.js}')],
      migrationsRun: false,
    };
  }
}
