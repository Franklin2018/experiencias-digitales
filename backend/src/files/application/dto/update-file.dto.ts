import { IsInt, IsOptional, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateFileDto {
  @ApiPropertyOptional({ description: 'Orden de visualización', example: 1, minimum: 0 })
  @IsInt()
  @IsOptional()
  @Min(0)
  order?: number;
}
