import { IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateTaskDto {
  @ApiPropertyOptional({ description: 'Contexto o descripción del reto' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  context?: string;
}
