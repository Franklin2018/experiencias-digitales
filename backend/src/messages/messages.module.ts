import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MessageController } from './controllers/message.controller';
import { MessageService } from './application/services/message.service';
import { Message } from './domain/entities/message.entity';
import { Content } from '../contents/domain/entities/content.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Message, Content])],
  controllers: [MessageController],
  providers: [MessageService],
  exports: [MessageService],
})
export class MessagesModule {}
