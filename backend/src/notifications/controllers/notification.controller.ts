import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  Patch,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { NotificationService } from '../application/services/notification.service';
import { CreateNotificationDto } from '../application/dto/create-notification.dto';
import { NotificationResponseDto } from '../application/dto/notification-response.dto';

@ApiTags('Notifications')
@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una notificación' })
  @ApiResponse({ status: 201, type: NotificationResponseDto })
  async create(@Body() dto: CreateNotificationDto) {
    const notification = await this.notificationService.create(dto);
    return { success: true, data: notification };
  }

  @Get()
  @ApiOperation({ summary: 'Listar notificaciones' })
  async findAll(
    @Query('experienceId') experienceId?: string,
    @Query('isRead') isRead?: string,
  ) {
    const isReadBool = isRead !== undefined ? isRead === 'true' : undefined;
    const notifications = await this.notificationService.findAll(
      experienceId,
      isReadBool,
    );
    return { success: true, data: notifications };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una notificación por ID' })
  async findOne(@Param('id') id: string) {
    const notification = await this.notificationService.findOne(id);
    return { success: true, data: notification };
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Marcar notificación como leída' })
  @ApiResponse({ status: 200, type: NotificationResponseDto })
  async markAsRead(@Param('id') id: string) {
    const notification = await this.notificationService.markAsRead(id);
    return { success: true, data: notification };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una notificación (soft delete)' })
  async remove(@Param('id') id: string) {
    await this.notificationService.remove(id);
  }
}
