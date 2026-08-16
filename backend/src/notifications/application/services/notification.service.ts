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

  async create(dto: CreateNotificationDto & { contentId?: string }): Promise<Notification> {
    const experience = await this.experienceRepository.findOne({
      where: { id: dto.experienceId, deletedAt: null },
    });
    if (!experience) {
      throw new NotFoundException('Experiencia no encontrada');
    }

    // Prevenir duplicados: verificar si ya existe una notificación para esta
    // experiencia con el mismo eventSource (y contentId cuando aplica)
    const whereDuplicate: any = {
      experience: { id: dto.experienceId },
      eventSource: dto.eventSource,
      deletedAt: null,
    };
    if (dto.contentId) {
      whereDuplicate.contentId = dto.contentId;
    }

    const existing = await this.notificationRepository.findOne({
      where: whereDuplicate,
    });

    if (existing) {
      return existing;
    }

    const notification = this.notificationRepository.create({
      eventSource: dto.eventSource,
      channel: dto.channel || NotificationChannel.PUSH,
      status: NotificationStatus.PENDING,
      message: dto.message,
      experience: { id: dto.experienceId },
      contentId: dto.contentId || null,
      isRead: false,
    });

    return this.notificationRepository.save(notification);
  }

  async findAll(experienceId?: string, isRead?: boolean): Promise<Notification[]> {
    const where: any = { deletedAt: null };
    if (experienceId) {
      where.experience = { id: experienceId };
    }
    if (isRead !== undefined) {
      where.isRead = isRead;
    }
    return this.notificationRepository.find({
      where,
      order: { createdAt: 'DESC' },
      loadRelationIds: true,
    });
  }

  async findOne(id: string): Promise<Notification> {
    const notification = await this.notificationRepository.findOne({
      where: { id, deletedAt: null },
      loadRelationIds: true,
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