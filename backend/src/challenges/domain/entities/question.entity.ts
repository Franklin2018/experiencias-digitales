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
import { Challenge } from './challenge.entity';
import { AnswerOption } from './answer-option.entity';

@Entity('question')
export class Question {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text' })
  statement: string;

  @Column({ type: 'int', default: 0 })
  order: number;

  @ManyToOne(() => Challenge, (challenge) => challenge.questions)
  @JoinColumn({ name: 'challenge_id' })
  challenge: Challenge;

  @Column({ name: 'challenge_id', type: 'uuid' })
  challengeId: string;

  @OneToMany(() => AnswerOption, (option) => option.question)
  options: AnswerOption[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;
}
