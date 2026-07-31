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
