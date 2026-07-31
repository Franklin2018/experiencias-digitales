import { IsString, IsEnum, IsUUID, IsInt, IsOptional, Min, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ContentType } from '../../domain/entities/content.entity';

export class CreateContentDto {
  @ApiProperty({
    description: 'Nombre del contenido',
    example: 'Mi carta de amor',
    maxLength: 200,
  })
  @IsString()
  @MaxLength(200)
  name: string;

  @ApiProperty({
    description: 'Tipo de contenido',
    enum: ContentType,
    example: ContentType.LETTER,
  })
  @IsEnum(ContentType)
  type: ContentType;

  @ApiProperty({
    description: 'ID de la experiencia a la que pertenece',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID()
  experienceId: string;

  @ApiPropertyOptional({
    description: 'Orden de visualización del contenido dentro de la experiencia',
    example: 0,
    minimum: 0,
  })
  @IsInt()
  @IsOptional()
  @Min(0)
  order?: number;
}
