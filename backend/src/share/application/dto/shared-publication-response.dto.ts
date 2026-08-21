import { ApiProperty } from '@nestjs/swagger';
import { ExperienceStatus } from '../../../experiences/domain/entities/experience.entity';

class SharedExperienceDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  slug: string;

  @ApiProperty({ nullable: true })
  description: string | null;

  @ApiProperty({ nullable: true })
  eventDate: string | null;

  @ApiProperty({ enum: ExperienceStatus })
  status: ExperienceStatus;

  @ApiProperty({ nullable: true })
  ogImageUrl: string | null;
}

class SharedContentDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  type: string;

  @ApiProperty()
  order: number;
}

export class SharedPublicationResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  shareSlug: string;

  @ApiProperty()
  experienceId: string;

  @ApiProperty({ type: () => SharedExperienceDto })
  experience: SharedExperienceDto;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty({ type: () => [SharedContentDto] })
  authorizedContents: SharedContentDto[];

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}