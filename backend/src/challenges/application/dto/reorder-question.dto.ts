import { IsUUID, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ReorderQuestionItemDto {
  @ApiProperty({ example: 'c3d4e5f6-a7b8-9012-cdef-345678901234', description: 'ID de la pregunta' })
  @IsUUID()
  id: string;

  @ApiProperty({ example: 2, description: 'Nuevo orden de la pregunta' })
  @IsInt()
  @Min(0)
  order: number;
}

export class ReorderQuestionDto {
  @ApiProperty({
    description: 'Array de preguntas con su nuevo orden',
    type: [ReorderQuestionItemDto],
    example: [
      { id: 'c3d4e5f6-a7b8-9012-cdef-345678901234', order: 0 },
      { id: 'd4e5f6a7-b8c9-0123-defa-456789012345', order: 1 },
    ],
  })
  items: ReorderQuestionItemDto[];
}
