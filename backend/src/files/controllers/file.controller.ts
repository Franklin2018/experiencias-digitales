import { Controller, Get, Post, Delete, Body, Param, Query, HttpCode, HttpStatus, UseInterceptors, UploadedFile, BadRequestException, Patch } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiConsumes,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { FileService } from '../application/services/file.service';
import { FileResponseDto } from '../application/dto/file-response.dto';
import { ReorderFileItemDto } from '../application/dto/reorder-file.dto';
import { CurrentSender } from '../../auth/decorators/current-sender.decorator';
import { Sender } from '../../senders/domain/entities/sender.entity';

@ApiTags('Files')
@ApiBearerAuth()
@Controller('files')
export class FileController {
  constructor(private readonly fileService: FileService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({
    summary: 'Subir un archivo a Cloudinary',
    description: 'Recibe un archivo multipart/form-data, lo sube a Cloudinary y guarda los metadatos en la base de datos. Tipos permitidos: JPG, PNG, WEBP, MP4, WEBM, MOV, MP3, WAV, PDF.',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Archivo a subir junto con el contentId',
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: 'Archivo multimedia (imagen, video, audio o PDF)',
        },
        contentId: {
          type: 'string',
          description: 'ID del contenido al que se asocia el archivo',
          example: '550e8400-e29b-41d4-a716-446655440001',
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Archivo subido exitosamente.', type: FileResponseDto })
  @ApiResponse({ status: 400, description: 'Tipo de archivo no permitido o límite alcanzado.' })
  @ApiResponse({ status: 404, description: 'Contenido no encontrado.' })
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Body('contentId') contentId: string,
    @CurrentSender() sender: Sender,
  ) {
    if (!file) {
      throw new BadRequestException('No se ha proporcionado ningún archivo');
    }
    if (!contentId) {
      throw new BadRequestException('contentId es requerido');
    }
    const data = await this.fileService.upload(file, contentId, sender.id);
    return { data };
  }

  @Get()
  @ApiOperation({ summary: 'Listar archivos', description: 'Obtiene todos los archivos. Se puede filtrar por contentId.' })
  @ApiQuery({ name: 'contentId', required: false, description: 'ID del contenido para filtrar archivos', example: '550e8400-e29b-41d4-a716-446655440001' })
  @ApiResponse({ status: 200, description: 'Lista de archivos.', type: [FileResponseDto] })
  async findAll(@Query('contentId') contentId: string,  @CurrentSender() sender: Sender,) {
    const data = await this.fileService.findAll(contentId, sender.id);
    return { data };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un archivo por ID', description: 'Retorna los metadatos de un archivo específico.' })
  @ApiParam({ name: 'id', description: 'ID del archivo', example: '550e8400-e29b-41d4-a716-446655440002' })
  @ApiResponse({ status: 200, description: 'Archivo encontrado.', type: FileResponseDto })
  @ApiResponse({ status: 404, description: 'Archivo no encontrado.' })
  async findOne(@Param('id') id: string, @CurrentSender() sender: Sender,) {
    const data = await this.fileService.findOne(id, sender.id);
    return { data };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un archivo', description: 'Elimina el archivo de Cloudinary y realiza soft delete en la base de datos.' })
  @ApiParam({ name: 'id', description: 'ID del archivo', example: '550e8400-e29b-41d4-a716-446655440002' })
  @ApiResponse({ status: 204, description: 'Archivo eliminado.' })
  @ApiResponse({ status: 404, description: 'Archivo no encontrado.' })
  async remove(@Param('id') id: string,  @CurrentSender() sender: Sender,) {
    await this.fileService.remove(id, sender.id);
  }

  @Patch('reorder')
  @ApiOperation({ summary: 'Reordenar archivos', description: 'Actualiza el campo order de múltiples archivos en una sola petición.' })
  @ApiBody({ type: [ReorderFileItemDto], description: 'Array de objetos con id y nuevo order' })
  @ApiResponse({ status: 200, description: 'Archivos reordenados.' })
  async reorder(@Body() items: ReorderFileItemDto[], @CurrentSender() sender: Sender,) {
    await this.fileService.reorder(items, sender.id);
    return { data: true };
  }
}
