import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Content } from '../../../contents/domain/entities/content.entity';
import { Question } from './question.entity';

export enum ChallengeType {
  QUESTIONS = 'questions',
  CONDITION = 'condition',
}

@Entity('challenge')
export class Challenge {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: ChallengeType,
    default: ChallengeType.QUESTIONS,
  })
  type: ChallengeType;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @OneToOne(() => Content, (content) => content.challenge)
  @JoinColumn({ name: 'content_id' })
  content: Content;

  @Column({ name: 'content_id', type: 'uuid' })
  contentId: string;

  @OneToMany(() => Question, (question) => question.challenge)
  questions: Question[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;
}
