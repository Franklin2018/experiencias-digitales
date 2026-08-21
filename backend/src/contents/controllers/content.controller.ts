import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, HttpCode, HttpStatus } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ContentService } from '../application/services/content.service';
import { CreateContentDto } from '../application/dto/create-content.dto';
import { UpdateContentDto } from '../application/dto/update-content.dto';
import { ContentResponseDto } from '../application/dto/content-response.dto';
import { ReorderContentItemDto } from '../application/dto/reorder-content.dto';
import { CurrentSender } from 'src/auth/decorators/current-sender.decorator';
import { Sender } from '@senders/domain/entities/sender.entity';

@ApiTags('Contents')
@ApiBearerAuth()
@Controller('contents')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo contenido', description: 'Crea un contenido (carta, video, reconocimiento o cápsula del tiempo) asociado a una experiencia.' })
  @ApiBody({ type: CreateContentDto })
  @ApiResponse({ status: 201, description: 'Contenido creado exitosamente.', type: ContentResponseDto })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  @ApiResponse({ status: 404, description: 'Experiencia no encontrada.' })
  async create(@Body() dto: CreateContentDto, @CurrentSender() sender: Sender,) {
    const data = await this.contentService.create(dto,  sender.id);
    return { data };
  }

  @Get()
  @ApiOperation({ summary: 'Listar contenidos', description: 'Obtiene todos los contenidos. Se puede filtrar por experienceId.' })
  @ApiQuery({ name: 'experienceId', required: false, description: 'ID de la experiencia para filtrar contenidos', example: '550e8400-e29b-41d4-a716-446655440000' })
  @ApiResponse({ status: 200, description: 'Lista de contenidos.', type: [ContentResponseDto] })
  async findAll(@Query('experienceId') experienceId: string, @CurrentSender() sender: Sender,) {
    const data = await this.contentService.findAll(experienceId, sender.id);
    return { data };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un contenido por ID', description: 'Retorna un contenido específico incluyendo sus archivos, mensaje, desafío y reto asociados.' })
  @ApiParam({ name: 'id', description: 'ID del contenido', example: '550e8400-e29b-41d4-a716-446655440001' })
  @ApiResponse({ status: 200, description: 'Contenido encontrado.', type: ContentResponseDto })
  @ApiResponse({ status: 404, description: 'Contenido no encontrado.' })
  async findOne(@Param('id') id: string, @CurrentSender() sender: Sender,) {
    const data = await this.contentService.findOne(id, sender.id);
    return { data };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar completamente un contenido', description: 'Reemplaza todos los campos editables de un contenido.' })
  @ApiParam({ name: 'id', description: 'ID del contenido', example: '550e8400-e29b-41d4-a716-446655440001' })
  @ApiBody({ type: UpdateContentDto })
  @ApiResponse({ status: 200, description: 'Contenido actualizado.', type: ContentResponseDto })
  @ApiResponse({ status: 404, description: 'Contenido no encontrado.' })
  async update(@Param('id') id: string, @Body() dto: UpdateContentDto, @CurrentSender() sender: Sender,) {
    const data = await this.contentService.update(id, dto, sender.id);
    return { data };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente un contenido', description: 'Actualiza solo los campos proporcionados de un contenido.' })
  @ApiParam({ name: 'id', description: 'ID del contenido', example: '550e8400-e29b-41d4-a716-446655440001' })
  @ApiBody({ type: UpdateContentDto })
  @ApiResponse({ status: 200, description: 'Contenido actualizado.', type: ContentResponseDto })
  @ApiResponse({ status: 404, description: 'Contenido no encontrado.' })
  async partialUpdate(@Param('id') id: string, @Body() dto: UpdateContentDto,  @CurrentSender() sender: Sender,) {
    const data = await this.contentService.update(id, dto, sender.id);
    return { data };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un contenido', description: 'Realiza una eliminación lógica (soft delete) del contenido y sus relaciones.' })
  @ApiParam({ name: 'id', description: 'ID del contenido', example: '550e8400-e29b-41d4-a716-446655440001' })
  @ApiResponse({ status: 204, description: 'Contenido eliminado.' })
  @ApiResponse({ status: 404, description: 'Contenido no encontrado.' })
  async remove(@Param('id') id: string,  @CurrentSender() sender: Sender,) {
    await this.contentService.remove(id, sender.id);
  }

  @Patch('reorder')
  @ApiOperation({ summary: 'Reordenar contenidos', description: 'Actualiza el campo order de múltiples contenidos en una sola petición.' })
  @ApiBody({ type: [ReorderContentItemDto], description: 'Array de objetos con id y nuevo order' })
  @ApiResponse({ status: 200, description: 'Contenidos reordenados.' })
  async reorder(@Body() items: ReorderContentItemDto[], @CurrentSender() sender: Sender,) {
    await this.contentService.reorder(items, sender.id);
    return { data: true, message: 'Contenidos reordenados'};
  }
}
