import { IsString, IsOptional, IsUUID, IsInt, Min, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateQuestionDto {
  @ApiProperty({ example: '¿En qué ciudad nos conocimos por primera vez?', description: 'Enunciado de la pregunta' })
  @IsString()
  @IsNotEmpty()
  statement: string;

  @ApiPropertyOptional({ example: 0, description: 'Orden de visualización de la pregunta' })
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number;

  @ApiProperty({ example: 'b2c3d4e5-f6a7-8901-bcde-f23456789012', description: 'ID del desafío al que pertenece la pregunta' })
  @IsUUID()
  challengeId: string;
}
