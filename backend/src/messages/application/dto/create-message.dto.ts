import { IsString, IsOptional, IsUUID, IsEnum, MaxLength, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MessageType } from '../../domain/entities/message.entity';

export class CreateMessageDto {
  @ApiPropertyOptional({ example: 'Una dedicatoria especial', description: 'Título opcional del mensaje' })
  @IsOptional()
  @IsString()
  @MaxLength(300)
  title?: string;

  @ApiProperty({ example: 'Querida María, este mensaje es para recordarte lo especial que eres para mí...', description: 'Texto del mensaje (máximo 3000 caracteres, permite emojis)' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(3000)
  text: string;

  @ApiPropertyOptional({ enum: MessageType, example: MessageType.INTRODUCTION, description: 'Tipo de mensaje' })
  @IsOptional()
  @IsEnum(MessageType)
  type?: MessageType;

  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', description: 'ID del contenido al que pertenece el mensaje' })
  @IsUUID()
  contentId: string;
}
