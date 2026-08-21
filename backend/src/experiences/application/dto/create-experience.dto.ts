import { IsString, IsOptional, IsDateString, IsUUID, IsEnum, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ExperienceStatus } from '../../domain/entities/experience.entity';
import { IsFutureDate } from '../../../shared/validators/is-future-date.validator';

export class CreateExperienceDto {
  @ApiProperty({ example: 'Mi Experiencia Especial', description: 'Nombre de la experiencia' })
  @IsString()
  @MaxLength(200)
  name: string;

  @ApiPropertyOptional({ example: 'mi-experiencia-especial', description: 'Slug único para la URL pública (opcional, se genera automáticamente)' })
  @IsOptional()
  @IsString()
  @MaxLength(300)
  slug?: string;

  @ApiPropertyOptional({ example: 'Una experiencia digital única y memorable', description: 'Descripción de la experiencia' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: '2026-08-15', description: 'Fecha del evento o celebración (hoy o futura)' })
  @IsOptional()
  @IsDateString()
  @IsFutureDate({ message: 'La fecha del evento debe ser hoy o una fecha futura' })
  eventDate?: string;

  @ApiProperty({ example: 'uuid-del-sender', description: 'ID del remitente' })
  @IsUUID()
  senderId: string;

  @ApiProperty({ example: 'uuid-del-recipient', description: 'ID del destinatario' })
  @IsUUID()
  recipientId: string;
}
