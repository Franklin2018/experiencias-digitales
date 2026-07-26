import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Diagnostics')
@Controller('diagnostics')
export class DiagnosticController {
  constructor(private readonly configService: ConfigService) {}

  @Get('cloudinary')
  @ApiOperation({ summary: 'Verificar configuración de Cloudinary' })
  checkCloudinary() {
    const cloudName = this.configService.get<string>('CLOUDINARY_CLOUD_NAME');
    const apiKey = this.configService.get<string>('CLOUDINARY_API_KEY');
    const apiSecret = this.configService.get<string>('CLOUDINARY_API_SECRET');

    return {
      cloudName: {
        configured: !!cloudName,
        value: cloudName || 'NO CONFIGURADO',
        isDefault: cloudName === 'tu_cloud_name',
      },
      apiKey: {
        configured: !!apiKey,
        value: apiKey ? `${apiKey.substring(0, 4)}****` : 'NO CONFIGURADO',
        isDefault: apiKey === 'tu_api_key',
      },
      apiSecret: {
        configured: !!apiSecret,
        value: apiSecret ? `${apiSecret.substring(0, 4)}****` : 'NO CONFIGURADO',
        isDefault: apiSecret === 'tu_api_secret',
      },
      allConfigured: !!cloudName && !!apiKey && !!apiSecret &&
        cloudName !== 'tu_cloud_name' &&
        apiKey !== 'tu_api_key' &&
        apiSecret !== 'tu_api_secret',
    };
  }
}
