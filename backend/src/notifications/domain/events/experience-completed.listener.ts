import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { NotificationService } from '../../application/services/notification.service';

export class ExperienceCompletedEvent {
  constructor(
    public readonly experienceId: string,
    public readonly slug: string,
  ) {}
}

@Injectable()
export class ExperienceCompletedListener {
  constructor(private readonly notificationService: NotificationService) {}

  @OnEvent('experience.completed')
  async handle(event: ExperienceCompletedEvent) {
    // El servicio NotificationService.create() deriva automáticamente
    // el senderId desde la Experience asociada (experience.senderId).
    // No es necesario pasar senderId explícitamente desde el listener.
    await this.notificationService.create({
      eventSource: 'experience.completed',
      channel: 'push' as any,
      message: `El destinatario ha completado la experiencia: ${event.slug}`,
      experienceId: event.experienceId,
    });
  }
}
