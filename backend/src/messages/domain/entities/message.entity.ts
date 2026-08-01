import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Content } from '../../../contents/domain/entities/content.entity';

export enum MessageType {
  INTRODUCTION = 'introduction',
  GENERAL = 'general',
}

@Entity('message')
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 300, nullable: true })
  title: string | null;

  @Column({ type: 'text' })
  text: string;

  @Column({
    type: 'enum',
    enum: MessageType,
    default: MessageType.INTRODUCTION,
  })
  type: MessageType;

  @OneToOne(() => Content, (content) => content.message)
  @JoinColumn({ name: 'content_id' })
  content: Content;

  @Column({ name: 'content_id', type: 'uuid' })
  contentId: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;
}
