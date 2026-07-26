import { Module } from '@nestjs/common';
import { DatabaseConfig } from './config/database.config';
import { CloudinaryConfig } from './config/cloudinary.config';
import { CloudinaryProvider } from './config/cloudinary.provider';
import { HealthController } from './controllers/health.controller';
import { DiagnosticController } from './controllers/diagnostic.controller';

@Module({
  providers: [DatabaseConfig, CloudinaryConfig, CloudinaryProvider],
  exports: [DatabaseConfig, CloudinaryConfig, CloudinaryProvider],
  controllers: [HealthController, DiagnosticController],
})
export class CoreModule {}
