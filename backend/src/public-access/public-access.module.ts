import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Experience } from '../experiences/domain/entities/experience.entity';
import { Content } from '../contents/domain/entities/content.entity';
import { Task } from '../tasks/domain/entities/task.entity';
import { Challenge } from '../challenges/domain/entities/challenge.entity';
import { Question } from '../challenges/domain/entities/question.entity';
import { AnswerOption } from '../challenges/domain/entities/answer-option.entity';
import { PublicAccessService } from './application/services/public-access.service';
import { PublicAccessController } from './controllers/public-access.controller';
import { ShareModule } from '../share/share.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Experience,
      Content,
      Task,
      Challenge,
      Question,
      AnswerOption,      
    ]),ShareModule,
  ],
  controllers: [PublicAccessController],
  providers: [PublicAccessService],
})
export class PublicAccessModule {}
