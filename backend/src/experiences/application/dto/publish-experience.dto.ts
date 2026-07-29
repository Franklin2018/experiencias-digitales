import { ApiProperty } from '@nestjs/swagger';

export class PublishExperienceDto {
  @ApiProperty({ example: 'uuid-de-la-experiencia', description: 'ID de la experiencia a publicar' })
  id: string;
}
