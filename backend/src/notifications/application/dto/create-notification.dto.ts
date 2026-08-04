import { IsNotEmpty, IsString, IsUUID, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { NotificationChannel } from '../../domain/entities/notification.entity';

export class CreateNotificationDto {
  @ApiProperty({ description: 'Evento origen que generó la notificación' })
  @IsNotEmpty()
  @IsString()
  eventSource: string;

  @ApiPropertyOptional({ enum: NotificationChannel, default: NotificationChannel.PUSH })
  @IsOptional()
  @IsEnum(NotificationChannel)
  channel?: NotificationChannel;

  @ApiProperty({ description: 'Mensaje de la notificación' })
  @IsNotEmpty()
  @IsString()
  message: string;

  @ApiProperty({ description: 'ID de la experiencia asociada' })
  @IsNotEmpty()
  @IsUUID()
  experienceId: string;
}
