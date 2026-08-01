import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Content } from '../../domain/entities/content.entity';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { CreateContentDto } from '../dto/create-content.dto';
import { UpdateContentDto } from '../dto/update-content.dto';

@Injectable()
export class ContentService {
  constructor(
    @InjectRepository(Content)
    private readonly contentRepository: Repository<Content>,
    @InjectRepository(Experience)
    private readonly experienceRepository: Repository<Experience>,
  ) {}

  async create(dto: CreateContentDto): Promise<Content> {
    const experience = await this.experienceRepository.findOne({
      where: { id: dto.experienceId, deletedAt: null },
    });
    if (!experience) {
      throw new NotFoundException('Experiencia no encontrada');
    }

    const content = this.contentRepository.create({
      name: dto.name,
      type: dto.type,
      experienceId: dto.experienceId,
      order: dto.order ?? 0,
    });

    return this.contentRepository.save(content);
  }

  async findAll(experienceId?: string): Promise<Content[]> {
    const where: any = { deletedAt: null };
    if (experienceId) {
      where.experienceId = experienceId;
    }
    return this.contentRepository.find({
      where,
      order: { order: 'ASC' },
      //ANTES
      //relations: ['files'],
      // DESPUÉS
      relations: ['files', 'message', 'challenge', 'task'],
    });
  }

  async findOne(id: string): Promise<Content> {
    const content = await this.contentRepository.findOne({
      where: { id, deletedAt: null },
      relations: ['files', 'message', 'challenge', 'task'],
    });
    if (!content) {
      throw new NotFoundException('Contenido no encontrado');
    }
    return content;
  }

  async update(id: string, dto: UpdateContentDto): Promise<Content> {
    const content = await this.findOne(id);

    if (dto.name !== undefined) content.name = dto.name;
    if (dto.type !== undefined) content.type = dto.type;
    if (dto.order !== undefined) content.order = dto.order;

    return this.contentRepository.save(content);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.contentRepository.softDelete(id);
  }

  async reorder(items: { id: string; order: number }[]): Promise<void> {
    for (const item of items) {
      await this.contentRepository.update(item.id, { order: item.order });
    }
  }
}
