import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PublicAccessService } from '../application/services/public-access.service';

@ApiTags('Public Access')
@Controller('public')
export class PublicAccessController {
  constructor(private readonly publicAccessService: PublicAccessService) {}
}
