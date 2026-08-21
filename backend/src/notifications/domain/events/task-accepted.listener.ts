import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotificationService } from '../../application/services/notification.service';
import { TaskAcceptedEvent } from '../../../tasks/domain/events/task-accepted.event';
import { Content } from '../../../contents/domain/entities/content.entity';

@Injectable()
export class TaskAcceptedListener {
  constructor(
    private readonly notificationService: NotificationService,
    @InjectRepository(Content)
    private readonly contentRepository: Repository<Content>,
  ) {}

  @OnEvent('task.accepted')
  async handle(event: TaskAcceptedEvent) {
    const content = await this.contentRepository.findOne({
      where: { id: event.contentId, deletedAt: null },
      relations: ['experience'],
    });

    if (!content || !content.experience) {
      console.error(
        '[TaskAcceptedListener] No se encontró contenido o experiencia. Evento:',
        event,
      );
      return;
    }

    const experienceId = content.experience.id;
    const contentName = content.name || event.contentId;
    const message = `Reto aceptado - Contenido: ${contentName}`;

    // El servicio NotificationService.create() deriva automáticamente
    // el senderId desde la Experience asociada (experience.senderId).
    // No es necesario pasar senderId explícitamente desde el listener.
    await this.notificationService.create({
      eventSource: 'task.accepted',
      channel: 'push' as any,
      message,
      experienceId: experienceId,
      contentId: event.contentId,
    });
  }
}
