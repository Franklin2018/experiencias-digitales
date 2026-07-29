import { IsString, IsOptional, IsEmail, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSenderDto {
  @ApiProperty({ example: 'Juan Pérez', description: 'Nombre del remitente' })
  @IsString()
  @MaxLength(200)
  name: string;

  @ApiPropertyOptional({ example: 'juan@email.com', description: 'Correo electrónico del remitente' })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email?: string;

  @ApiPropertyOptional({ example: '+56912345678', description: 'Teléfono del remitente' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  phone?: string;

  @ApiPropertyOptional({ example: '+56912345678', description: 'Número de WhatsApp para notificaciones' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  whatsappNumber?: string;
}
