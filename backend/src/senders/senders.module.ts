import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SenderController } from './controllers/sender.controller';
import { SenderAdminController } from './controllers/sender-admin.controller';
import { SenderService } from './application/services/sender.service';
import { SenderAdminService } from './application/services/sender-admin.service';
import { Sender } from './domain/entities/sender.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sender])],
  controllers: [SenderController,  SenderAdminController],
  providers: [SenderService, SenderAdminService],
  exports: [SenderService, TypeOrmModule],
})
export class SendersModule {}
