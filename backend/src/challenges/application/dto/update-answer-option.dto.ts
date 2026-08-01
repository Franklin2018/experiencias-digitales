import { IsString, IsOptional, IsBoolean, IsInt, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateAnswerOptionDto {
  @ApiPropertyOptional({ example: 'Barcelona', description: 'Texto de la opción de respuesta' })
  @IsOptional()
  @IsString()
  text?: string;

  @ApiPropertyOptional({ example: true, description: 'Indica si esta es la opción correcta' })
  @IsOptional()
  @IsBoolean()
  isCorrect?: boolean;

  @ApiPropertyOptional({ example: 1, description: 'Orden de visualización de la opción' })
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number;
}
