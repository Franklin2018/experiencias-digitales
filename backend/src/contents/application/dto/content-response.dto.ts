import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ContentType } from '../../domain/entities/content.entity';
import { FileResponseDto } from '../../../files/application/dto/file-response.dto';


export class MessageResponseDto {
  @ApiProperty({ description: 'ID del mensaje', example: '550e8400-e29b-41d4-a716-446655440003' })
  id: string;

  @ApiPropertyOptional({ description: 'Título del mensaje', example: 'Para ti' })
  title?: string;

  @ApiProperty({ description: 'Texto del mensaje', example: 'Quería dedicarte estas palabras...' })
  text: string;

  @ApiProperty({ description: 'ID del contenido asociado', example: '550e8400-e29b-41d4-a716-446655440001' })
  contentId: string;

  @ApiProperty({ description: 'Fecha de creación' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de actualización' })
  updatedAt: Date;
}

export class ContentResponseDto {
  @ApiProperty({ description: 'ID único del contenido', example: '550e8400-e29b-41d4-a716-446655440001' })
  id: string;

  @ApiProperty({ description: 'Nombre del contenido', example: 'Mi carta de amor' })
  name: string;

  @ApiPropertyOptional({ description: 'Título del contenido', example: 'Un recuerdo inolvidable' })
  title?: string | null;

  @ApiPropertyOptional({ description: 'Descripción del contenido', example: 'Esta foto fue tomada en nuestro primer viaje juntos...' })
  description?: string | null;

  @ApiProperty({ description: 'Tipo de contenido', enum: ContentType, example: ContentType.LETTER })
  type: ContentType;

  @ApiProperty({ description: 'Orden de visualización', example: 0 })
  order: number;

  @ApiProperty({ description: 'ID de la experiencia asociada', example: '550e8400-e29b-41d4-a716-446655440000' })
  experienceId: string;

  @ApiPropertyOptional({ description: 'Archivos asociados al contenido', type: [FileResponseDto] })
  files?: FileResponseDto[];

  @ApiPropertyOptional({ description: 'Mensaje asociado al contenido', type: MessageResponseDto })
  message?: MessageResponseDto | null;

  @ApiPropertyOptional({ description: 'Desafío asociado al contenido' })
  challenge?: any | null;

  @ApiPropertyOptional({ description: 'Reto asociado al contenido' })
  task?: any | null;

  @ApiProperty({ description: 'Fecha de creación' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de última actualización' })
  updatedAt: Date;
}
