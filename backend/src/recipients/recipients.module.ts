import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecipientController } from './controllers/recipient.controller';
import { RecipientService } from './application/services/recipient.service';
import { Recipient } from './domain/entities/recipient.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Recipient])],
  controllers: [RecipientController],
  providers: [RecipientService],
  exports: [RecipientService],
})
export class RecipientsModule {}
