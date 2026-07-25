import { Module } from '@nestjs/common';
import { PublicAccessController } from './controllers/public-access.controller';
import { PublicAccessService } from './application/services/public-access.service';

@Module({
  controllers: [PublicAccessController],
  providers: [PublicAccessService],
})
export class PublicAccessModule {}
