import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiConsumes, ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CloudinaryService } from '../infrastructure/services/cloudinary.service';
import { UploadResponseDto } from '../application/dto/upload-response.dto';
import { ResponseWrapperDto } from '../../shared/dto/response-wrapper.dto';
import type { Express } from 'express';

@ApiTags('Files')
@Controller('files')
export class FileController {
  constructor(private readonly cloudinaryService: CloudinaryService) {}

  @Post('test-upload')
  @ApiOperation({ summary: 'Subir un archivo de prueba a Cloudinary' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Archivo a subir',
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Archivo subido exitosamente', type: UploadResponseDto })
  @ApiResponse({ status: 400, description: 'Error en la subida del archivo' })
  @UseInterceptors(FileInterceptor('file'))
  async testUpload(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<ResponseWrapperDto<UploadResponseDto>> {
    if (!file) {
      throw new BadRequestException('No se ha proporcionado ningún archivo');
    }

    // Validar tipos permitidos
    const allowedMimeTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/webp',
      'video/mp4',
      'video/webm',
      'video/quicktime',
      'audio/mpeg',
      'audio/wav',
      'application/pdf',
    ];

    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        `Tipo de archivo no permitido: ${file.mimetype}. Tipos permitidos: JPG, JPEG, PNG, WEBP, MP4, WEBM, MOV, MP3, WAV, PDF`,
      );
    }

    // Validar tamaño máximo (10MB para prueba)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      throw new BadRequestException(`El archivo excede el tamaño máximo permitido de 10MB`);
    }

    const result = await this.cloudinaryService.uploadFile(file);

    const response: UploadResponseDto = {
      url: result.secure_url,
      publicId: result.public_id,
      format: result.format,
      bytes: result.bytes,
      originalName: file.originalname,
    };

    return ResponseWrapperDto.success(response, 'Archivo subido exitosamente a Cloudinary');
  }
}
