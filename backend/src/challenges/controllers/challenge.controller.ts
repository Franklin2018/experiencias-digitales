import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ChallengeService } from '../application/services/challenge.service';

@ApiTags('Challenges')
@Controller('challenges')
export class ChallengeController {
  constructor(private readonly challengeService: ChallengeService) {}
}
