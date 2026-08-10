import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Sender } from '../../../senders/domain/entities/sender.entity';
import { Content } from '../../../contents/domain/entities/content.entity';
import { Notification } from '../../../notifications/domain/entities/notification.entity';
import { ExperienceRecipient } from './experience-recipient.entity';
import { QrCode } from '../../../qr-codes/domain/entities/qr-code.entity';

export enum ExperienceStatus {
  DRAFT = 'draft',
  READY = 'ready',
  OPEN = 'open',
  FINISHED = 'finished',
}

@Entity('experience')
export class Experience {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'varchar', length: 300, unique: true })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'date', nullable: true })
  eventDate: string  | null;

  @Column({
    type: 'enum',
    enum: ExperienceStatus,
    default: ExperienceStatus.DRAFT,
  })
  status: ExperienceStatus;

  

  @ManyToOne(() => Sender, (sender) => sender.experiences, { eager: true })
  @JoinColumn({ name: 'sender_id' })
  sender: Sender;

  @Column({name: 'sender_id', type: 'uuid', })
  senderId: string;

  @OneToMany(() => ExperienceRecipient, (er) => er.experience)
  experienceRecipients: ExperienceRecipient[];

  @OneToMany(() => Content, (content) => content.experience)
  contents: Content[];

  @OneToMany(() => Notification, (notification) => notification.experience)
  notifications: Notification[];

  @OneToMany(() => QrCode, (qrCode) => qrCode.experience)
  qrCodes: QrCode[];

  @Column({ type: 'varchar', length: 500, nullable: true })
  ogImageUrl: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;
}
