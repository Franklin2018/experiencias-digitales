import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { NotificationService } from '../../application/services/notification.service';
import { TaskAcceptedEvent } from '../../../tasks/domain/events/task-accepted.event';

@Injectable()
export class TaskAcceptedListener {
  constructor(private readonly notificationService: NotificationService) {}

  @OnEvent('task.accepted')
  async handle(event: TaskAcceptedEvent) {
    await this.notificationService.create({
      eventSource: 'task.accepted',
      channel: 'push' as any,
      message: `El destinatario ha aceptado un reto. Contenido: ${event.contentId}`,
      experienceId: event.experienceId,
    });
  }
}
