import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ExperienceService } from '../application/services/experience.service';

@ApiTags('Experiences')
@Controller('experiences')
export class ExperienceController {
  constructor(private readonly experienceService: ExperienceService) {}
}
