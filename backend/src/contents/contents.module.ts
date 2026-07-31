import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContentController } from './controllers/content.controller';
import { ContentService } from './application/services/content.service';
import { Content } from './domain/entities/content.entity';
import { Experience } from '../experiences/domain/entities/experience.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Content, Experience])],
  controllers: [ContentController],
  providers: [ContentService],
  exports: [ContentService],
})
export class ContentsModule {}
