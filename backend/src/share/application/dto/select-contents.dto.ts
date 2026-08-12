import { IsArray, IsUUID, ArrayMinSize } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SelectContentsDto {
  @ApiProperty({ type: [String], description: 'IDs de contenidos autorizados para compartir' })
  @IsArray()
  @IsUUID('4', { each: true })
  @ArrayMinSize(1, { message: 'Debes seleccionar al menos un contenido para compartir' })
  contentIds: string[];
}
