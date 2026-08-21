import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ExperienceRecipient } from '../../../experiences/domain/entities/experience-recipient.entity';
import { Sender } from '../../../senders/domain/entities/sender.entity';

@Entity('recipient')
export class Recipient {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  phone: string;

  @Column({ type: 'date', nullable: true })
  birthday: Date | null;

  @ManyToOne(() => Sender, (sender) => sender.recipients)
  @JoinColumn({ name: 'sender_id' })
  sender: Sender;

  @Column({ name: 'sender_id', type: 'uuid', nullable: false })
  senderId: string;

  @OneToMany(() => ExperienceRecipient, (er) => er.recipient)
  experienceRecipients: ExperienceRecipient[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;
}
