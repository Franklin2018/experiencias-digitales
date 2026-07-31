import { ApiProperty } from '@nestjs/swagger';
import { ContentType } from '../../domain/entities/content.entity';

export class ContentResponseDto {
  @ApiProperty({ description: 'ID único del contenido', example: '550e8400-e29b-41d4-a716-446655440001' })
  id: string;

  @ApiProperty({ description: 'Nombre del contenido', example: 'Mi carta de amor' })
  name: string;

  @ApiProperty({ description: 'Tipo de contenido', enum: ContentType, example: ContentType.LETTER })
  type: ContentType;

  @ApiProperty({ description: 'Orden de visualización', example: 0 })
  order: number;

  @ApiProperty({ description: 'ID de la experiencia asociada', example: '550e8400-e29b-41d4-a716-446655440000' })
  experienceId: string;

  @ApiProperty({ description: 'Fecha de creación' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de última actualización' })
  updatedAt: Date;
}
