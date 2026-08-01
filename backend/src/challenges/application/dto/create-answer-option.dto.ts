import { IsString, IsOptional, IsUUID, IsBoolean, IsInt, Min, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAnswerOptionDto {
  @ApiProperty({ example: 'Madrid', description: 'Texto de la opción de respuesta' })
  @IsString()
  @IsNotEmpty()
  text: string;

  @ApiPropertyOptional({ example: false, description: 'Indica si esta es la opción correcta' })
  @IsOptional()
  @IsBoolean()
  isCorrect?: boolean;

  @ApiPropertyOptional({ example: 0, description: 'Orden de visualización de la opción' })
  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number;

  @ApiProperty({ example: 'd4e5f6a7-b8c9-0123-defa-456789012345', description: 'ID de la pregunta a la que pertenece la opción' })
  @IsUUID()
  questionId: string;
}
