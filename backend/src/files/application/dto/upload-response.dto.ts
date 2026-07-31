import { ApiProperty } from '@nestjs/swagger';

export class UploadResponseDto {
  @ApiProperty({ description: 'ID del archivo guardado', example: '550e8400-e29b-41d4-a716-446655440002' })
  id: string;

  @ApiProperty({ description: 'Nombre original', example: 'foto-aniversario.jpg' })
  originalName: string;

  @ApiProperty({ description: 'URL pública en Cloudinary', example: 'https://res.cloudinary.com/demo/image/upload/v1699999999/experiencias_digitales/1699999999999-foto-aniversario.jpg' })
  url: string;

  @ApiProperty({ description: 'Tipo de archivo', example: 'image' })
  type: string;

  @ApiProperty({ description: 'Formato', example: 'jpg' })
  format: string;

  @ApiProperty({ description: 'Tamaño en bytes', example: 2048000 })
  size: number;

  @ApiProperty({ description: 'ID del contenido asociado', example: '550e8400-e29b-41d4-a716-446655440001' })
  contentId: string;
}
