import { IsString, IsOptional, IsInt, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateQuestionDto {
  @ApiPropertyOptional({ example: '¿Cuál es mi color favorito?', description: 'Enunciado de la pregunta' })
  @IsOptional()
  @IsString()
  statement?: string;

  @ApiPropertyOptional({ example: 1, description: 'Orden de visualización de la pregunta' })
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number;
}
