import { IsUUID, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ReorderAnswerOptionItemDto {
  @ApiProperty({ example: 'e5f6a7b8-c9d0-1234-efab-567890123456', description: 'ID de la opción de respuesta' })
  @IsUUID()
  id: string;

  @ApiProperty({ example: 1, description: 'Nuevo orden de la opción' })
  @IsInt()
  @Min(0)
  order: number;
}

export class ReorderAnswerOptionDto {
  @ApiProperty({
    description: 'Array de opciones con su nuevo orden',
    type: [ReorderAnswerOptionItemDto],
    example: [
      { id: 'e5f6a7b8-c9d0-1234-efab-567890123456', order: 0 },
      { id: 'f6a7b8c9-d0e1-2345-fabc-678901234567', order: 1 },
    ],
  })
  items: ReorderAnswerOptionItemDto[];
}
