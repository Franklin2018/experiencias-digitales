import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { RecipientService } from '../application/services/recipient.service';

@ApiTags('Recipients')
@Controller('recipients')
export class RecipientController {
  constructor(private readonly recipientService: RecipientService) {}
}
