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
  UseInterceptors,
  ClassSerializerInterceptor,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { SenderService } from '../application/services/sender.service';
import { CreateSenderDto } from '../application/dto/create-sender.dto';
import { UpdateSenderDto } from '../application/dto/update-sender.dto';
import { SenderResponseDto } from '../application/dto/sender-response.dto';
import { ResponseWrapperDto } from '../../shared/dto/response-wrapper.dto';
import { CurrentSender } from '../../auth/decorators/current-sender.decorator';
import { Sender } from '../domain/entities/sender.entity';

@ApiTags('Senders')
@ApiBearerAuth()
@UseInterceptors(ClassSerializerInterceptor)
@Controller('senders')
export class SenderController {
  constructor(private readonly senderService: SenderService) {}

  @Get('me')
  @ApiOperation({ summary: 'Obtener mi perfil' })
  @ApiResponse({ status: 200, type: SenderResponseDto })
  async getProfile(
    @CurrentSender() sender: Sender,
  ): Promise<ResponseWrapperDto<SenderResponseDto>> {
    const profile = await this.senderService.findOne(sender.id);
    return ResponseWrapperDto.success(profile, 'Perfil obtenido exitosamente');
  }

  @Patch('me')
  @ApiOperation({ summary: 'Actualizar mi perfil' })
  @ApiResponse({ status: 200, type: SenderResponseDto })
  async updateProfile(
    @Body() updateSenderDto: UpdateSenderDto,
    @CurrentSender() sender: Sender,
  ): Promise<ResponseWrapperDto<SenderResponseDto>> {
    const updated = await this.senderService.update(sender.id, updateSenderDto);
    return ResponseWrapperDto.success(updated, 'Perfil actualizado exitosamente');
  }

  @Delete('me')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar mi cuenta (soft delete)' })
  async removeMyAccount(
    @CurrentSender() sender: Sender,
  ): Promise<void> {
    await this.senderService.remove(sender.id);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los remitentes' })
  @ApiResponse({ status: 200, description: 'Lista de remitentes', type: [SenderResponseDto] })
  async findAll(): Promise<ResponseWrapperDto<SenderResponseDto[]>> {
    const senders = await this.senderService.findAll();
    return ResponseWrapperDto.success(senders, 'Remitentes obtenidos exitosamente');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un remitente por ID' })
  @ApiResponse({ status: 200, description: 'Remitente encontrado', type: SenderResponseDto })
  @ApiResponse({ status: 404, description: 'Remitente no encontrado' })
  async findOne(@Param('id') id: string): Promise<ResponseWrapperDto<SenderResponseDto>> {
    const sender = await this.senderService.findOne(id);
    return ResponseWrapperDto.success(sender, 'Remitente obtenido exitosamente');
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar completamente un remitente' })
  @ApiResponse({ status: 200, description: 'Remitente actualizado', type: SenderResponseDto })
  async update(
    @Param('id') id: string,
    @Body() updateSenderDto: UpdateSenderDto,
  ): Promise<ResponseWrapperDto<SenderResponseDto>> {
    const sender = await this.senderService.update(id, updateSenderDto);
    return ResponseWrapperDto.success(sender, 'Remitente actualizado exitosamente');
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente un remitente' })
  @ApiResponse({ status: 200, description: 'Remitente actualizado', type: SenderResponseDto })
  async partialUpdate(
    @Param('id') id: string,
    @Body() updateSenderDto: UpdateSenderDto,
  ): Promise<ResponseWrapperDto<SenderResponseDto>> {
    const sender = await this.senderService.update(id, updateSenderDto);
    return ResponseWrapperDto.success(sender, 'Remitente actualizado exitosamente');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un remitente (soft delete)' })
  @ApiResponse({ status: 204, description: 'Remitente eliminado' })
  async remove(@Param('id') id: string): Promise<void> {
    await this.senderService.remove(id);
  }
}