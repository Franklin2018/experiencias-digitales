import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Content } from './domain/entities/content.entity';
import { Experience } from '../experiences/domain/entities/experience.entity';
import { Challenge } from '../challenges/domain/entities/challenge.entity';
import { Question } from '../challenges/domain/entities/question.entity';
import { AnswerOption } from '../challenges/domain/entities/answer-option.entity';
import { Task } from '../tasks/domain/entities/task.entity';
import { Message } from '../messages/domain/entities/message.entity';
import { File } from '../files/domain/entities/file.entity';
import { ContentService } from './application/services/content.service';
import { ContentController } from './controllers/content.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Content,
      Experience,
      Challenge,
      Question,
      AnswerOption,
      Task,
      Message,
      File,
    ]),
  ],
  controllers: [ContentController],
  providers: [ContentService],
  exports: [ContentService],
})
export class ContentsModule {}
