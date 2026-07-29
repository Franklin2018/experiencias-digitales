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
import { SenderService } from '../application/services/sender.service';
import { CreateSenderDto } from '../application/dto/create-sender.dto';
import { UpdateSenderDto } from '../application/dto/update-sender.dto';
import { SenderResponseDto } from '../application/dto/sender-response.dto';
import { ResponseWrapperDto } from '../../shared/dto/response-wrapper.dto';

@ApiTags('Senders')
@Controller('senders')
export class SenderController {
  constructor(private readonly senderService: SenderService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo remitente' })
  @ApiResponse({ status: 201, description: 'Remitente creado exitosamente', type: SenderResponseDto })
  async create(@Body() createSenderDto: CreateSenderDto): Promise<ResponseWrapperDto<SenderResponseDto>> {
    const sender = await this.senderService.create(createSenderDto);
    return ResponseWrapperDto.success(sender, 'Remitente creado exitosamente');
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
