import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { MessageService } from '../application/services/message.service';
import { CreateMessageDto } from '../application/dto/create-message.dto';
import { UpdateMessageDto } from '../application/dto/update-message.dto';
import { ResponseWrapperDto } from '../../shared/dto/response-wrapper.dto';
import { MessageResponseDto } from '../application/dto/message-response.dto';
import { CurrentSender } from 'src/auth/decorators/current-sender.decorator';
import { Sender } from '@senders/domain/entities/sender.entity';

@ApiTags('Messages')
@ApiBearerAuth()
@Controller('messages')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo mensaje para un contenido' })
  @ApiResponse({ status: 201, description: 'Mensaje creado exitosamente', type: MessageResponseDto })
  @ApiResponse({ status: 409, description: 'El contenido ya tiene un mensaje asociado' })
  async create(@Body() dto: CreateMessageDto) {
    const data = await this.messageService.create(dto);
    return ResponseWrapperDto.success(data, 'Mensaje creado exitosamente');
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los mensajes o filtrar por contentId' })
  @ApiQuery({ name: 'contentId', required: false, description: 'Filtrar mensajes por ID de contenido' })
  @ApiResponse({ status: 200, description: 'Lista de mensajes', type: [MessageResponseDto] })
  async findAll(@Query('contentId') contentId?: string) {
    if (contentId) {
      const data = await this.messageService.findByContentId(contentId);
      return ResponseWrapperDto.success(data, 'Mensaje consultado exitosamente');
    }
    const data = await this.messageService.findAll();
    return ResponseWrapperDto.success(data, 'Mensajes listados exitosamente');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un mensaje por ID' })
  @ApiResponse({ status: 200, description: 'Mensaje encontrado', type: MessageResponseDto })
  @ApiResponse({ status: 404, description: 'Mensaje no encontrado' })
  async findOne(@Param('id') id: string) {
    const data = await this.messageService.findOne(id);
    return ResponseWrapperDto.success(data, 'Mensaje obtenido exitosamente');
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar completamente un mensaje' })
  @ApiResponse({ status: 200, description: 'Mensaje actualizado', type: MessageResponseDto })
  @ApiResponse({ status: 404, description: 'Mensaje no encontrado' })
  async update(@Param('id') id: string, @Body() dto: UpdateMessageDto, @CurrentSender() sender: Sender) {
    const data = await this.messageService.update(id, dto, sender.id);
    return ResponseWrapperDto.success(data, 'Mensaje actualizado exitosamente');
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente un mensaje' })
  @ApiResponse({ status: 200, description: 'Mensaje actualizado', type: MessageResponseDto })
  @ApiResponse({ status: 404, description: 'Mensaje no encontrado' })
  async partialUpdate(@Param('id') id: string, @Body() dto: UpdateMessageDto, @CurrentSender() sender: Sender) {
    const data = await this.messageService.update(id, dto, sender.id);
    return ResponseWrapperDto.success(data, 'Mensaje actualizado exitosamente');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un mensaje (soft delete)' })
  @ApiResponse({ status: 204, description: 'Mensaje eliminado' })
  @ApiResponse({ status: 404, description: 'Mensaje no encontrado' })
  async remove(@Param('id') id: string, @CurrentSender() sender: Sender): Promise<void> {
    await this.messageService.remove(id, sender.id);
  }
}