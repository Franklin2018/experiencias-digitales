import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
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

  /**
   * Crea una notificación.
   *
   * @param dto - Datos de la notificación.
   * @param senderId - ID del sender autenticado (desde controller).
   *                    Si se omite (listeners de dominio), se deriva automáticamente
   *                    del sender asociado a la experiencia.
   */
  async create(
    dto: CreateNotificationDto & { contentId?: string },
    senderId?: string,
  ): Promise<Notification> {
    const experience = await this.experienceRepository.findOne({
      where: { id: dto.experienceId, deletedAt: null },
    });
    if (!experience) {
      throw new NotFoundException('Experiencia no encontrada');
    }

    // Derivar el senderId desde la experiencia (fuente única de verdad)
    const derivedSenderId = experience.senderId;

    // Si se invoca desde el controller REST, validar que la experiencia pertenece
    // al usuario autenticado
    if (senderId && senderId !== derivedSenderId) {
      throw new ForbiddenException(
        'No tienes permiso para crear notificaciones en esta experiencia',
      );
    }

    const finalSenderId = senderId || derivedSenderId;

    // Prevenir duplicados: verificar si ya existe una notificación para esta
    // experiencia con el mismo eventSource (y contentId cuando aplica)
    const whereDuplicate: any = {
      sender: { id: finalSenderId },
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
      // Antes: senderId: finalSenderId (columna duplicada, ver entidad).
      // Ahora se asigna vía la relación, igual que experience arriba.
      sender: { id: finalSenderId },
      contentId: dto.contentId || null,
      isRead: false,
    });

    return this.notificationRepository.save(notification);
  }

  /**
   * Lista las notificaciones del sender autenticado.
   *
   * @param senderId - ID del sender autenticado (obligatorio).
   * @param experienceId - Filtrar por experiencia (opcional).
   * @param isRead - Filtrar por estado de lectura (opcional).
   */
  async findAll(
    senderId: string,
    experienceId?: string,
    isRead?: boolean,
  ): Promise<Notification[]> {
    const where: any = { deletedAt: null, sender: { id: senderId } };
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

  /**
   * Obtiene una notificación específica validando propiedad.
   *
   * @param id - ID de la notificación.
   * @param senderId - ID del sender autenticado (obligatorio).
   */
  async findOne(id: string, senderId: string): Promise<Notification> {
    const notification = await this.notificationRepository.findOne({
      where: { id, deletedAt: null, sender: { id: senderId } },
      loadRelationIds: true,
    });
    if (!notification) {
      throw new NotFoundException('Notificación no encontrada');
    }
    return notification;
  }

  /**
   * Marca una notificación como leída validando propiedad.
   *
   * @param id - ID de la notificación.
   * @param senderId - ID del sender autenticado (obligatorio).
   */
  async markAsRead(id: string, senderId: string): Promise<Notification> {
    // Valida existencia y propiedad primero (lanza 404 si no aplica)
    await this.findOne(id, senderId);

    // Update dirigido: solo tocamos la columna isRead. Evitamos recargar la
    // entidad completa (con relaciones vía loadRelationIds) y volver a
    // guardarla con save(), que era lo que disparaba el conflicto de FK
    // por el doble mapeo de sender_id.
    await this.notificationRepository.update(id, { isRead: true });

    return this.findOne(id, senderId);
  }

  /**
   * Elimina (soft delete) una notificación validando propiedad.
   *
   * @param id - ID de la notificación.
   * @param senderId - ID del sender autenticado (obligatorio).
   */
  async remove(id: string, senderId: string): Promise<void> {
    // Valida existencia y propiedad primero (lanza 404 si no aplica)
    await this.findOne(id, senderId);

    // softDelete a nivel de query builder (por id), en vez de cargar la
    // entidad completa y llamar softRemove() sobre ella — mismo motivo
    // que en markAsRead: evitar re-serializar relaciones innecesariamente.
    await this.notificationRepository.softDelete(id);
  }
}