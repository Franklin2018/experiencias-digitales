import { ApiProperty } from '@nestjs/swagger';
import { FileType } from '../../domain/entities/file.entity';

export class FileResponseDto {
  @ApiProperty({ description: 'ID único del archivo', example: '550e8400-e29b-41d4-a716-446655440002' })
  id: string;

  @ApiProperty({ description: 'Nombre original del archivo', example: 'foto-aniversario.jpg' })
  originalName: string;

  @ApiProperty({ description: 'Nombre físico en Cloudinary', example: 'experiencias_digitales/1699999999999-foto-aniversario' })
  physicalName: string;

  @ApiProperty({ description: 'Tipo de archivo', enum: FileType, example: FileType.IMAGE })
  type: FileType;

  @ApiProperty({ description: 'Extensión', example: 'jpg' })
  format: string;

  @ApiProperty({ description: 'Tamaño en bytes', example: 2048000 })
  size: number;

  @ApiProperty({ description: 'URL pública', example: 'https://res.cloudinary.com/demo/image/upload/v1699999999/experiencias_digitales/1699999999999-foto-aniversario.jpg' })
  url: string;

  @ApiProperty({ description: 'Orden de visualización', example: 0 })
  order: number;

  @ApiProperty({ description: 'ID del contenido asociado', example: '550e8400-e29b-41d4-a716-446655440001' })
  contentId: string;

  @ApiProperty({ description: 'Fecha de creación' })
  createdAt: Date;
}
