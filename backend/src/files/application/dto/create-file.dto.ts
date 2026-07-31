import { IsString, IsEnum, IsUUID, IsInt, IsOptional, Min, IsUrl } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { FileType } from '../../domain/entities/file.entity';

export class CreateFileDto {
  @ApiProperty({ description: 'Nombre original del archivo', example: 'foto-aniversario.jpg' })
  @IsString()
  originalName: string;

  @ApiProperty({ description: 'Nombre físico en Cloudinary (public_id)', example: 'experiencias_digitales/1699999999999-foto-aniversario' })
  @IsString()
  physicalName: string;

  @ApiProperty({ description: 'Tipo de archivo', enum: FileType, example: FileType.IMAGE })
  @IsEnum(FileType)
  type: FileType;

  @ApiProperty({ description: 'Extensión del archivo', example: 'jpg' })
  @IsString()
  format: string;

  @ApiProperty({ description: 'Tamaño en bytes', example: 2048000 })
  @IsInt()
  size: number;

  @ApiProperty({ description: 'URL pública del archivo en Cloudinary', example: 'https://res.cloudinary.com/demo/image/upload/v1699999999/experiencias_digitales/1699999999999-foto-aniversario.jpg' })
  @IsUrl()
  url: string;

  @ApiPropertyOptional({ description: 'Orden de visualización', example: 0, minimum: 0 })
  @IsInt()
  @IsOptional()
  @Min(0)
  order?: number;

  @ApiProperty({ description: 'ID del contenido al que pertenece', example: '550e8400-e29b-41d4-a716-446655440001' })
  @IsUUID()
  contentId: string;
}
