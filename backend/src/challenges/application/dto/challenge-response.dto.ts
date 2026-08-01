import { ApiProperty } from '@nestjs/swagger';

export class AnswerOptionResponseDto {
  @ApiProperty({ example: 'e5f6a7b8-c9d0-1234-efab-567890123456', description: 'ID único de la opción' })
  id: string;

  @ApiProperty({ example: 'Madrid', description: 'Texto de la opción' })
  text: string;

  @ApiProperty({ example: false, description: 'Indica si es la respuesta correcta' })
  isCorrect: boolean;

  @ApiProperty({ example: 0, description: 'Orden de visualización' })
  order: number;

  @ApiProperty({ example: 'd4e5f6a7-b8c9-0123-defa-456789012345', description: 'ID de la pregunta asociada' })
  questionId: string;

  @ApiProperty({ example: '2026-07-31T22:00:00.000Z', description: 'Fecha de creación' })
  createdAt: Date;

  @ApiProperty({ example: '2026-07-31T22:00:00.000Z', description: 'Fecha de última actualización' })
  updatedAt: Date;
}

export class QuestionResponseDto {
  @ApiProperty({ example: 'd4e5f6a7-b8c9-0123-defa-456789012345', description: 'ID único de la pregunta' })
  id: string;

  @ApiProperty({ example: '¿En qué ciudad nos conocimos?', description: 'Enunciado de la pregunta' })
  statement: string;

  @ApiProperty({ example: 0, description: 'Orden de visualización' })
  order: number;

  @ApiProperty({ example: 'b2c3d4e5-f6a7-8901-bcde-f23456789012', description: 'ID del desafío asociado' })
  challengeId: string;

  @ApiProperty({ description: 'Opciones de respuesta de la pregunta', type: [AnswerOptionResponseDto] })
  options: AnswerOptionResponseDto[];

  @ApiProperty({ example: '2026-07-31T22:00:00.000Z', description: 'Fecha de creación' })
  createdAt: Date;

  @ApiProperty({ example: '2026-07-31T22:00:00.000Z', description: 'Fecha de última actualización' })
  updatedAt: Date;
}

export class ChallengeResponseDto {
  @ApiProperty({ example: 'b2c3d4e5-f6a7-8901-bcde-f23456789012', description: 'ID único del desafío' })
  id: string;

  @ApiProperty({ example: 'questions', description: 'Tipo de desafío' })
  type: string;

  @ApiProperty({ example: 'Responde correctamente para desbloquear', description: 'Descripción del desafío', nullable: true })
  description: string | null;

  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', description: 'ID del contenido asociado' })
  contentId: string;

  @ApiProperty({ description: 'Preguntas del desafío', type: [QuestionResponseDto] })
  questions: QuestionResponseDto[];

  @ApiProperty({ example: '2026-07-31T22:00:00.000Z', description: 'Fecha de creación' })
  createdAt: Date;

  @ApiProperty({ example: '2026-07-31T22:00:00.000Z', description: 'Fecha de última actualización' })
  updatedAt: Date;
}
