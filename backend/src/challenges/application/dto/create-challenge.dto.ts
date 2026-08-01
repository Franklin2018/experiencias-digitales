import { IsString, IsOptional, IsUUID, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ChallengeType } from '../../domain/entities/challenge.entity';

export class CreateChallengeDto {
  @ApiPropertyOptional({ enum: ChallengeType, example: ChallengeType.QUESTIONS, description: 'Tipo de desafío' })
  @IsOptional()
  @IsEnum(ChallengeType)
  type?: ChallengeType;

  @ApiPropertyOptional({ example: 'Responde correctamente todas las preguntas para desbloquear este contenido', description: 'Descripción del desafío' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', description: 'ID del contenido al que pertenece el desafío' })
  @IsUUID()
  contentId: string;
}
