import { ApiProperty } from '@nestjs/swagger';

export class MessageResponseDto {
  @ApiProperty({ example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', description: 'ID único del mensaje' })
  id: string;

  @ApiProperty({ example: 'Una dedicatoria especial', description: 'Título del mensaje', nullable: true })
  title: string | null;

  @ApiProperty({ example: 'Querida María, este mensaje es para recordarte...', description: 'Texto del mensaje' })
  text: string;

  @ApiProperty({ example: 'introduction', description: 'Tipo de mensaje' })
  type: string;

  @ApiProperty({ example: 'b2c3d4e5-f6a7-8901-bcde-f23456789012', description: 'ID del contenido asociado' })
  contentId: string;

  @ApiProperty({ example: '2026-07-31T22:00:00.000Z', description: 'Fecha de creación' })
  createdAt: Date;

  @ApiProperty({ example: '2026-07-31T22:00:00.000Z', description: 'Fecha de última actualización' })
  updatedAt: Date;
}
