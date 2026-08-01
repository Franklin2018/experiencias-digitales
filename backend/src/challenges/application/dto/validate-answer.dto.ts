import { IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ValidateAnswerDto {
  @ApiProperty({ example: 'd4e5f6a7-b8c9-0123-defa-456789012345', description: 'ID de la pregunta a responder' })
  @IsUUID()
  questionId: string;

  @ApiProperty({ example: 'e5f6a7b8-c9d0-1234-efab-567890123456', description: 'ID de la opción seleccionada' })
  @IsUUID()
  optionId: string;
}
