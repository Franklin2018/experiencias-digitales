import { ApiProperty } from '@nestjs/swagger';
import { ExperienceStatus } from '../../domain/entities/experience.entity';

export class SenderInfoDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ nullable: true })
  email: string | null;

  @ApiProperty({ nullable: true })
  phone: string | null;
}

export class RecipientInfoDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ nullable: true })
  email: string | null;

  @ApiProperty({ nullable: true })
  phone: string | null;
}

export class ExperienceResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  slug: string;

  @ApiProperty({ nullable: true })
  description: string | null;

  @ApiProperty({ nullable: true })
  eventDate: Date | null;

  @ApiProperty({ enum: ExperienceStatus })
  status: ExperienceStatus;

  @ApiProperty({ type: () => SenderInfoDto, nullable: true })
  sender?: SenderInfoDto;

  @ApiProperty({ type: () => RecipientInfoDto, nullable: true })
  recipient?: RecipientInfoDto;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
