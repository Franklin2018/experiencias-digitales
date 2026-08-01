import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChallengeController } from './controllers/challenge.controller';
import { ChallengeService } from './application/services/challenge.service';
import { Challenge } from './domain/entities/challenge.entity';
import { Question } from './domain/entities/question.entity';
import { AnswerOption } from './domain/entities/answer-option.entity';
import { Content } from '../contents/domain/entities/content.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Challenge, Question, AnswerOption, Content])],
  controllers: [ChallengeController],
  providers: [ChallengeService],
  exports: [ChallengeService],
})
export class ChallengesModule {}
