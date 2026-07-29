import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Experience } from './experience.entity';
import { Recipient } from '../../../recipients/domain/entities/recipient.entity';

@Entity('experience_recipient')
export class ExperienceRecipient {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Experience, (experience) => experience.experienceRecipients)
  @JoinColumn({ name: 'experience_id' })
  experience: Experience;

  @Column({name: 'experience_id', type: 'uuid',})
  experienceId: string;

  @ManyToOne(() => Recipient, (recipient) => recipient.experienceRecipients)
  @JoinColumn({ name: 'recipient_id' })
  recipient: Recipient;

  @Column({name: 'recipient_id',type: 'uuid',})
  recipientId: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
