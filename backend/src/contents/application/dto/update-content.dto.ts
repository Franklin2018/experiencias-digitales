import { IsString, IsEnum, IsInt, IsOptional, Min, MaxLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { ContentType } from '../../domain/entities/content.entity';

export class UpdateContentDto {
  @ApiPropertyOptional({
    description: 'Nombre del contenido',
    example: 'Mi carta de amor actualizada',
    maxLength: 200,
  })
  @IsString()
  @MaxLength(200)
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({
    description: 'Título del contenido',
    example: 'Un recuerdo inolvidable',
    maxLength: 50,
  })
  @IsString()
  @MaxLength(50)
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({
    description: 'Descripción del contenido',
    example: 'Esta foto fue tomada en nuestro primer viaje juntos...',
    maxLength: 550,
  })
  @IsString()
  @MaxLength(550)
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    description: 'Tipo de contenido',
    enum: ContentType,
    example: ContentType.VIDEO,
  })
  @IsEnum(ContentType)
  @IsOptional()
  type?: ContentType;

  @ApiPropertyOptional({
    description: 'Orden de visualización',
    example: 1,
    minimum: 0,
  })
  @IsInt()
  @IsOptional()
  @Min(0)
  order?: number;
}
