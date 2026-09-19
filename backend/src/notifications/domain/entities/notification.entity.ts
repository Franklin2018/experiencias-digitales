import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
  RelationId,
} from 'typeorm';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { Sender } from '../../../senders/domain/entities/sender.entity';

export enum NotificationStatus {
  PENDING = 'pending',
  SENT = 'sent',
  FAILED = 'failed',
}

export enum NotificationChannel {
  PUSH = 'push',
  EMAIL = 'email',
  WHATSAPP = 'whatsapp',
}

@Entity('notification')
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  eventSource: string;

  @Column({
    type: 'enum',
    enum: NotificationChannel,
    default: NotificationChannel.PUSH,
  })
  channel: NotificationChannel;

  @Column({
    type: 'enum',
    enum: NotificationStatus,
    default: NotificationStatus.PENDING,
  })
  status: NotificationStatus;

  @Column({ type: 'text' })
  message: string;

  @Column({ type: 'boolean', default: false })
  isRead: boolean;

  @ManyToOne(() => Experience, (experience) => experience.notifications)
  @JoinColumn({ name: 'experience_id' })
  experience: Experience;

  @RelationId((notification: Notification) => notification.experience)
  experienceId: string;

  @ManyToOne(() => Sender, (sender) => sender.notifications)
  @JoinColumn({ name: 'sender_id' })
  sender: Sender;

  // Antes había también un @Column({ name: 'sender_id' }) senderId aparte,
  // mapeando la MISMA columna física que la relación de arriba. Ese doble
  // mapeo es lo que causaba el error de foreign key al hacer save() sobre
  // la entidad completa en markAsRead(). Se reemplaza por @RelationId,
  // igual que ya se hacía con experienceId — no requiere migración, la
  // columna 'sender_id' ya existe gracias al @JoinColumn de arriba.
  @RelationId((notification: Notification) => notification.sender)
  senderId: string;

  @Column({ type: 'uuid', nullable: true })
  contentId: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;
}
