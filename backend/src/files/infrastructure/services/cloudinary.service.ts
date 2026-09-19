import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';
import { UploadApiResponse, UploadApiErrorResponse } from 'cloudinary';
import * as streamifier from 'streamifier';

@Injectable()
export class CloudinaryService {
  private readonly logger = new Logger(CloudinaryService.name);

  constructor(private readonly configService: ConfigService) {
    const cloudName = this.configService.get<string>('CLOUDINARY_CLOUD_NAME');
    const apiKey = this.configService.get<string>('CLOUDINARY_API_KEY');
    const apiSecret = this.configService.get<string>('CLOUDINARY_API_SECRET');

    if (!cloudName || cloudName === 'tu_cloud_name') {
      this.logger.error('❌ CLOUDINARY_CLOUD_NAME no está configurado correctamente');
    }
    if (!apiKey || apiKey === 'tu_api_key') {
      this.logger.error('❌ CLOUDINARY_API_KEY no está configurado correctamente');
    }
    if (!apiSecret || apiSecret === 'tu_api_secret') {
      this.logger.error('❌ CLOUDINARY_API_SECRET no está configurado correctamente');
    }

    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
    });

    this.logger.log('☁️  Cloudinary configurado');
  }

  /**
   * Genera un public_id seguro para Cloudinary a partir del nombre original del archivo.
   * - Quita la extensión usando la ÚLTIMA ocurrencia del punto (soporta nombres con varios puntos).
   * - Hace trim y reemplaza cualquier caracter no alfanumérico por guiones.
   * - Colapsa guiones repetidos y quita guiones al inicio/final.
   * Cloudinary rechaza public_id que terminen (o inicien) con espacios en blanco,
   * y en general es más seguro no depender de espacios/acentos/símbolos del nombre original.
   */
  private buildSafePublicId(originalName: string): string {
    const lastDotIndex = originalName.lastIndexOf('.');
    const nameWithoutExt =
      lastDotIndex > 0 ? originalName.slice(0, lastDotIndex) : originalName;

    const slug = nameWithoutExt
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // quita acentos
      .replace(/[^a-zA-Z0-9]+/g, '-') // cualquier caracter raro -> guion
      .replace(/-+/g, '-') // colapsa guiones repetidos
      .replace(/^-|-$/g, ''); // quita guiones al inicio/final

    return `${Date.now()}-${slug || 'archivo'}`;
  }

  async uploadFile(
    file: Express.Multer.File,
    folder = 'experiencias_digitales',
  ): Promise<UploadApiResponse> {
    this.logger.log(`Subiendo archivo: ${file.originalname} | Tamaño: ${(file.size / 1024).toFixed(2)} KB | Tipo: ${file.mimetype}`);

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'auto',
          public_id: this.buildSafePublicId(file.originalname),
        },
        (error: UploadApiErrorResponse, result: UploadApiResponse) => {
          if (error) {
            this.logger.error(`Error de Cloudinary: ${error.message}`);
            this.logger.error(`HTTP Status: ${error.http_code || 'N/A'}`);
            return reject(new BadRequestException(`Error al subir archivo: ${error.message}`));
          }
          this.logger.log(`✅ Archivo subido exitosamente: ${result.secure_url}`);
          resolve(result);
        },
      );

      streamifier.createReadStream(file.buffer).pipe(uploadStream);
    });
  }

  async deleteFile(publicId: string): Promise<void> {
    await cloudinary.uploader.destroy(publicId);
  }
}
