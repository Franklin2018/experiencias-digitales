import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsInt, Min } from 'class-validator';

export class ReorderContentItemDto {
  @ApiProperty({ description: 'ID del contenido', example: '550e8400-e29b-41d4-a716-446655440001' })
  @IsUUID()
  id: string;

  @ApiProperty({ description: 'Nuevo orden', example: 2, minimum: 0 })
  @IsInt()
  @Min(0)
  order: number;
}
