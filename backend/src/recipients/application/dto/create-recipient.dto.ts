import { IsString, IsOptional, IsEmail, MaxLength, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRecipientDto {
  @ApiProperty({ example: 'María González', description: 'Nombre del destinatario' })
  @IsString()
  @MaxLength(200)
  name: string;

  @ApiPropertyOptional({ example: 'maria@email.com', description: 'Correo electrónico del destinatario' })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email?: string;

  @ApiPropertyOptional({ example: '+56987654321', description: 'Teléfono del destinatario' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  phone?: string;

  @ApiPropertyOptional({ example: '1995-06-15', description: 'Fecha de cumpleaños (solo día y mes se usan)' })
  @IsOptional()
  @IsDateString()
  birthday?: string;
}
