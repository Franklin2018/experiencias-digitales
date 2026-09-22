import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { Message } from '../../../messages/domain/entities/message.entity';
import { Challenge } from '../../../challenges/domain/entities/challenge.entity';
import { Task } from '../../../tasks/domain/entities/task.entity';
import { File } from '../../../files/domain/entities/file.entity';

export enum ContentType {
  LETTER = 'letter',
  VIDEO = 'video',
  RECOGNITION = 'recognition',
  TIME_CAPSULE = 'time_capsule',
}

@Entity('content')
export class Content {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  title: string | null;

  @Column({ type: 'varchar', length: 550, nullable: true })
  description: string | null;

  @Column({
    type: 'enum',
    enum: ContentType,
    default: ContentType.LETTER,
  })
  type: ContentType;

  @Column({ type: 'int', default: 0 })
  order: number;

  @ManyToOne(() => Experience, (experience) => experience.contents)
  @JoinColumn({ name: 'experience_id' })
  experience: Experience;

  @OneToOne(() => Message, (message) => message.content)
  message: Message | null;

  @OneToOne(() => Challenge, (challenge) => challenge.content)
  challenge: Challenge | null;

  @OneToOne(() => Task, (task) => task.content)
  task: Task | null;

  @OneToMany(() => File, (file) => file.content)
  files: File[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;
}
