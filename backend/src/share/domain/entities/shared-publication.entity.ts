import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { Content } from '../../../contents/domain/entities/content.entity';

@Entity('shared_publication')
export class SharedPublication {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 300, unique: true })
  shareSlug: string;

  @ManyToOne(() => Experience, { eager: true })
  @JoinColumn({ name: 'experience_id' })
  experience: Experience;

  @Column({ name: 'experience_id', type: 'uuid' })
  experienceId: string;

  @ManyToMany(() => Content, { eager: true })
  @JoinTable({
    name: 'shared_publication_content',
    joinColumn: { name: 'shared_publication_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'content_id', referencedColumnName: 'id' },
  })
  authorizedContents: Content[];

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;
}
