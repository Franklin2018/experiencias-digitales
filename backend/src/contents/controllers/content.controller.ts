import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ContentService } from '../application/services/content.service';

@ApiTags('Contents')
@Controller('contents')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}
}
