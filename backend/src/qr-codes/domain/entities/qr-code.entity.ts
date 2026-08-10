import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Experience } from '../../../experiences/domain/entities/experience.entity';

@Entity('qr_code')
export class QrCode {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Experience, (experience) => experience.qrCodes, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'experience_id' })
  experience: Experience;

  @Column({ type: 'varchar', length: 500 })
  imageUrl: string;

  @Column({ type: 'varchar', length: 255 })
  publicId: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt: Date | null;
}
