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
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { NotificationService } from '../application/services/notification.service';
import { CreateNotificationDto } from '../application/dto/create-notification.dto';
import { NotificationResponseDto } from '../application/dto/notification-response.dto';
import { CurrentSender } from '../../auth/decorators/current-sender.decorator';

@ApiTags('Notifications')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una notificación' })
  @ApiResponse({ status: 201, type: NotificationResponseDto })
  async create(
    @Body() dto: CreateNotificationDto,
    @CurrentSender('id') senderId: string,
  ) {
    const notification = await this.notificationService.create(dto, senderId);
    return { success: true, data: notification };
  }

  @Get()
  @ApiOperation({ summary: 'Listar notificaciones del usuario autenticado' })
  async findAll(
    @CurrentSender('id') senderId: string,
    @Query('experienceId') experienceId?: string,
    @Query('isRead') isRead?: string,
  ) {
    const isReadBool = isRead !== undefined ? isRead === 'true' : undefined;
    const notifications = await this.notificationService.findAll(
      senderId,
      experienceId,
      isReadBool,
    );
    return { success: true, data: notifications };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una notificación por ID' })
  async findOne(
    @Param('id') id: string,
    @CurrentSender('id') senderId: string,
  ) {
    const notification = await this.notificationService.findOne(id, senderId);
    return { success: true, data: notification };
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Marcar notificación como leída' })
  @ApiResponse({ status: 200, type: NotificationResponseDto })
  async markAsRead(
    @Param('id') id: string,
    @CurrentSender('id') senderId: string,
  ) {
    const notification = await this.notificationService.markAsRead(id, senderId);
    return { success: true, data: notification };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una notificación (soft delete)' })
  async remove(
    @Param('id') id: string,
    @CurrentSender('id') senderId: string,
  ) {
    await this.notificationService.remove(id, senderId);
  }
}
