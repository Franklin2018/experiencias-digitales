import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExperienceController } from './controllers/experience.controller';
import { ExperienceService } from './application/services/experience.service';
import { Experience } from './domain/entities/experience.entity';
import { ExperienceRecipient } from './domain/entities/experience-recipient.entity';
import { SendersModule } from '../senders/senders.module';
import { RecipientsModule } from '../recipients/recipients.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Experience, ExperienceRecipient]),
    SendersModule,
    RecipientsModule,
  ],
  controllers: [ExperienceController],
  providers: [ExperienceService],
  exports: [ExperienceService],
})
export class ExperiencesModule {}
