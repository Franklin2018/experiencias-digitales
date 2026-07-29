import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ExperienceService } from '../application/services/experience.service';
import { CreateExperienceDto } from '../application/dto/create-experience.dto';
import { UpdateExperienceDto } from '../application/dto/update-experience.dto';
import { ExperienceResponseDto } from '../application/dto/experience-response.dto';
import { ResponseWrapperDto } from '../../shared/dto/response-wrapper.dto';

@ApiTags('Experiences')
@Controller('experiences')
export class ExperienceController {
  constructor(private readonly experienceService: ExperienceService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva experiencia' })
  @ApiResponse({ status: 201, description: 'Experiencia creada exitosamente', type: ExperienceResponseDto })
  async create(@Body() createExperienceDto: CreateExperienceDto): Promise<ResponseWrapperDto<any>> {
    const experience = await this.experienceService.create(createExperienceDto);
    return ResponseWrapperDto.success(experience, 'Experiencia creada exitosamente');
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las experiencias' })
  @ApiResponse({ status: 200, description: 'Lista de experiencias', type: [ExperienceResponseDto] })
  async findAll(): Promise<ResponseWrapperDto<any[]>> {
    const experiences = await this.experienceService.findAll();
    return ResponseWrapperDto.success(experiences, 'Experiencias obtenidas exitosamente');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una experiencia por ID' })
  @ApiResponse({ status: 200, description: 'Experiencia encontrada', type: ExperienceResponseDto })
  @ApiResponse({ status: 404, description: 'Experiencia no encontrada' })
  async findOne(@Param('id') id: string): Promise<ResponseWrapperDto<any>> {
    const experience = await this.experienceService.findOne(id);
    return ResponseWrapperDto.success(experience, 'Experiencia obtenida exitosamente');
  }

  @Get('by-slug/:slug')
  @ApiOperation({ summary: 'Obtener una experiencia por slug' })
  @ApiResponse({ status: 200, description: 'Experiencia encontrada', type: ExperienceResponseDto })
  @ApiResponse({ status: 404, description: 'Experiencia no encontrada' })
  async findBySlug(@Param('slug') slug: string): Promise<ResponseWrapperDto<any>> {
    const experience = await this.experienceService.findBySlug(slug);
    return ResponseWrapperDto.success(experience, 'Experiencia obtenida exitosamente');
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar completamente una experiencia' })
  @ApiResponse({ status: 200, description: 'Experiencia actualizada', type: ExperienceResponseDto })
  async update(
    @Param('id') id: string,
    @Body() updateExperienceDto: UpdateExperienceDto,
  ): Promise<ResponseWrapperDto<any>> {
    const experience = await this.experienceService.update(id, updateExperienceDto);
    return ResponseWrapperDto.success(experience, 'Experiencia actualizada exitosamente');
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente una experiencia' })
  @ApiResponse({ status: 200, description: 'Experiencia actualizada', type: ExperienceResponseDto })
  async partialUpdate(
    @Param('id') id: string,
    @Body() updateExperienceDto: UpdateExperienceDto,
  ): Promise<ResponseWrapperDto<any>> {
    const experience = await this.experienceService.update(id, updateExperienceDto);
    return ResponseWrapperDto.success(experience, 'Experiencia actualizada exitosamente');
  }

  @Post(':id/publish')
  @ApiOperation({ summary: 'Publicar una experiencia (cambiar estado a ready)' })
  @ApiResponse({ status: 200, description: 'Experiencia publicada', type: ExperienceResponseDto })
  @ApiResponse({ status: 400, description: 'La experiencia no puede ser publicada' })
  async publish(@Param('id') id: string): Promise<ResponseWrapperDto<any>> {
    const experience = await this.experienceService.publish(id);
    return ResponseWrapperDto.success(experience, 'Experiencia publicada exitosamente');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una experiencia (soft delete)' })
  @ApiResponse({ status: 204, description: 'Experiencia eliminada' })
  async remove(@Param('id') id: string): Promise<void> {
    await this.experienceService.remove(id);
  }
}
