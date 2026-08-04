import { IsNotEmpty, IsString, IsUUID, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({ description: 'Contexto o descripción del reto' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(2000)
  context: string;

  @ApiProperty({ description: 'ID del contenido al que se asocia el reto' })
  @IsNotEmpty()
  @IsUUID()
  contentId: string;
}
