import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SenderController } from './controllers/sender.controller';
import { SenderService } from './application/services/sender.service';
import { Sender } from './domain/entities/sender.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sender])],
  controllers: [SenderController],
  providers: [SenderService],
  exports: [SenderService],
})
export class SendersModule {}
