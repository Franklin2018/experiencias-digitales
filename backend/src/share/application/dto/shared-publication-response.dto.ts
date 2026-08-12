import { ApiProperty } from '@nestjs/swagger';
import { Content } from '../../../contents/domain/entities/content.entity';
import { Experience } from '../../../experiences/domain/entities/experience.entity';

export class SharedPublicationResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  shareSlug: string;

  @ApiProperty()
  experienceId: string;

  @ApiProperty({ type: () => Experience })
  experience: Experience;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty({ type: () => [Content] })
  authorizedContents: Content[];

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}