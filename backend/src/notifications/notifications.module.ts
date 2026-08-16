import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Notification } from './domain/entities/notification.entity';
import { Experience } from '../experiences/domain/entities/experience.entity';
import { Content } from '../contents/domain/entities/content.entity';
import { NotificationService } from './application/services/notification.service';
import { NotificationController } from './controllers/notification.controller';
import { TaskAcceptedListener } from './domain/events/task-accepted.listener';
import { ExperienceCompletedListener } from './domain/events/experience-completed.listener';

@Module({
  imports: [TypeOrmModule.forFeature([Notification, Experience, Content])],
  controllers: [NotificationController],
  providers: [
    NotificationService,
    TaskAcceptedListener,
    ExperienceCompletedListener,
  ],
  exports: [NotificationService],
})
export class NotificationsModule {}