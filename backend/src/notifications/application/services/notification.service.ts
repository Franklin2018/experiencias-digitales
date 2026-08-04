import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Notification,
  NotificationStatus,
  NotificationChannel,
} from '../../domain/entities/notification.entity';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { CreateNotificationDto } from '../dto/create-notification.dto';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepository: Repository<Notification>,
    @InjectRepository(Experience)
    private readonly experienceRepository: Repository<Experience>,
  ) {}

  async create(dto: CreateNotificationDto): Promise<Notification> {
    const experience = await this.experienceRepository.findOne({
      where: { id: dto.experienceId, deletedAt: null },
    });
    if (!experience) {
      throw new NotFoundException('Experiencia no encontrada');
    }

    const notification = this.notificationRepository.create({
      eventSource: dto.eventSource,
      channel: dto.channel || NotificationChannel.PUSH,
      status: NotificationStatus.PENDING,
      message: dto.message,
      experienceId: dto.experienceId,
      isRead: false,
    });

    return this.notificationRepository.save(notification);
  }

  async findAll(experienceId?: string, isRead?: boolean): Promise<Notification[]> {
    const where: any = { deletedAt: null };
    if (experienceId) {
      where.experienceId = experienceId;
    }
    if (isRead !== undefined) {
      where.isRead = isRead;
    }
    return this.notificationRepository.find({
      where,
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Notification> {
    const notification = await this.notificationRepository.findOne({
      where: { id, deletedAt: null },
    });
    if (!notification) {
      throw new NotFoundException('Notificación no encontrada');
    }
    return notification;
  }

  async markAsRead(id: string): Promise<Notification> {
    const notification = await this.findOne(id);
    notification.isRead = true;
    return this.notificationRepository.save(notification);
  }

  async remove(id: string): Promise<void> {
    const notification = await this.findOne(id);
    await this.notificationRepository.softRemove(notification);
  }
}
