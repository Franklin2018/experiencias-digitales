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
    await this.notificationService.create({
      eventSource: 'experience.completed',
      channel: 'push' as any,
      message: `El destinatario ha completado la experiencia: ${event.slug}`,
      experienceId: event.experienceId,
    });
  }
}
