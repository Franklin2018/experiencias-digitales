import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SenderService } from '../application/services/sender.service';

@ApiTags('Senders')
@Controller('senders')
export class SenderController {
  constructor(private readonly senderService: SenderService) {}
}
