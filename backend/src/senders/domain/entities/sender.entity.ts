import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { Recipient } from '../../../recipients/domain/entities/recipient.entity';
import { Notification } from '../../../notifications/domain/entities/notification.entity';

export enum SenderRole {
  SENDER = 'sender',
  ADMIN = 'admin',
}

export enum SenderStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  BLOCKED = 'blocked',
}

@Entity('sender')
export class Sender {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  phone: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  whatsappNumber: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255 })
  passwordHash: string;

  @Column({
    type: 'enum',
    enum: SenderRole,
    default: SenderRole.SENDER,
  })
  role: SenderRole;

  @Column({
    type: 'enum',
    enum: SenderStatus,
    default: SenderStatus.PENDING,
  })
  status: SenderStatus;

  @OneToMany(() => Experience, (experience) => experience.sender)
  experiences: Experience[];

  @OneToMany(() => Recipient, (recipient) => recipient.sender)
  recipients: Recipient[];

  @OneToMany(() => Notification, (notification) => notification.sender)
  notifications: Notification[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;
}
