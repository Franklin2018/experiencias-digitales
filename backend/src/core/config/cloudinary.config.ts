import { v2 as cloudinary } from 'cloudinary';
import { ConfigService } from '@nestjs/config';
import { Injectable, Logger, OnModuleInit } from '@nestjs/common';

@Injectable()
export class CloudinaryConfig implements OnModuleInit {
  private readonly logger = new Logger(CloudinaryConfig.name);

  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    const cloudName = this.configService.get<string>('CLOUDINARY_CLOUD_NAME');
    const apiKey = this.configService.get<string>('CLOUDINARY_API_KEY');
    const apiSecret = this.configService.get<string>('CLOUDINARY_API_SECRET');

    if (!cloudName || cloudName === 'tu_cloud_name') {
      this.logger.warn('⚠️  CLOUDINARY_CLOUD_NAME no configurado. Las subidas a Cloudinary fallarán.');
    }
    if (!apiKey || apiKey === 'tu_api_key') {
      this.logger.warn('⚠️  CLOUDINARY_API_KEY no configurado. Las subidas a Cloudinary fallarán.');
    }
    if (!apiSecret || apiSecret === 'tu_api_secret') {
      this.logger.warn('⚠️  CLOUDINARY_API_SECRET no configurado. Las subidas a Cloudinary fallarán.');
    }

    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
    });

    this.logger.log('☁️  Cloudinary configurado');
  }

  get instance() {
    return cloudinary;
  }
}
