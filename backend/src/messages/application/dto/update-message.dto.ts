import { IsString, IsOptional, IsEnum, MaxLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { MessageType } from '../../domain/entities/message.entity';

export class UpdateMessageDto {
  @ApiPropertyOptional({ example: 'Una dedicatoria actualizada', description: 'Título opcional del mensaje' })
  @IsOptional()
  @IsString()
  @MaxLength(300)
  title?: string;

  @ApiPropertyOptional({ example: 'Texto actualizado del mensaje...', description: 'Texto del mensaje (máximo 3000 caracteres)' })
  @IsOptional()
  @IsString()
  @MaxLength(3000)
  text?: string;

  @ApiPropertyOptional({ enum: MessageType, example: MessageType.GENERAL, description: 'Tipo de mensaje' })
  @IsOptional()
  @IsEnum(MessageType)
  type?: MessageType;
}
