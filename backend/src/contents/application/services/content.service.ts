import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Content } from '../../domain/entities/content.entity';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { Challenge } from '../../../challenges/domain/entities/challenge.entity';
import { Question } from '../../../challenges/domain/entities/question.entity';
import { AnswerOption } from '../../../challenges/domain/entities/answer-option.entity';
import { Task } from '../../../tasks/domain/entities/task.entity';
import { Message } from '../../../messages/domain/entities/message.entity';
import { File } from '../../../files/domain/entities/file.entity';
import { CreateContentDto } from '../dto/create-content.dto';
import { UpdateContentDto } from '../dto/update-content.dto';

@Injectable()
export class ContentService {
  constructor(
    @InjectRepository(Content)
    private readonly contentRepository: Repository<Content>,
    @InjectRepository(Experience)
    private readonly experienceRepository: Repository<Experience>,
    @InjectRepository(Challenge)
    private readonly challengeRepository: Repository<Challenge>,
    @InjectRepository(Question)
    private readonly questionRepository: Repository<Question>,
    @InjectRepository(AnswerOption)
    private readonly answerOptionRepository: Repository<AnswerOption>,
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
    @InjectRepository(Message)
    private readonly messageRepository: Repository<Message>,
    @InjectRepository(File)
    private readonly fileRepository: Repository<File>,
  ) {}

  // ============================================================
  // HELPERS DE OWNERSHIP
  // ============================================================
  private async verifyExperienceOwnership(
    experienceId: string,
    senderId: string,
  ): Promise<void> {
    const experience = await this.experienceRepository.findOne({
      where: { id: experienceId, deletedAt: null },
    });

    if (!experience) {
      throw new NotFoundException('Experiencia no encontrada');
    }

    if (experience.senderId !== senderId) {
      throw new ForbiddenException('No tienes permiso para esta experiencia');
    }
  }

  private async verifyContentOwnership(
    contentId: string,
    senderId: string,
  ): Promise<Content> {
    const content = await this.contentRepository.findOne({
      where: { id: contentId, deletedAt: null },
      relations: ['experience'],
    });

    if (!content) {
      throw new NotFoundException('Contenido no encontrado');
    }

    if (!content.experience || content.experience.senderId !== senderId) {
      throw new ForbiddenException('No tienes permiso para este contenido');
    }

    return content;
  }

  // ============================================================
  // CRUD
  // ============================================================
  async create(dto: CreateContentDto, senderId: string): Promise<Content> {
    await this.verifyExperienceOwnership(dto.experienceId, senderId);

    const content = this.contentRepository.create({
      name: dto.name,
      title: dto.title ?? null,
      description: dto.description ?? null,
      type: dto.type,
      experience: { id: dto.experienceId } as Experience,
      order: dto.order ?? 0,
    });

    return this.contentRepository.save(content);
  }

  async findAll(experienceId: string, senderId: string): Promise<Content[]> {
    await this.verifyExperienceOwnership(experienceId, senderId);

    return this.contentRepository.find({
      where: { experience: { id: experienceId }, deletedAt: null },
      order: { order: 'ASC' },
      relations: ['files', 'message', 'challenge', 'task'],
    });
  }

  async findOne(id: string, senderId: string): Promise<Content> {
    return this.verifyContentOwnership(id, senderId);
  }

  async update(
    id: string,
    dto: UpdateContentDto,
    senderId: string,
  ): Promise<Content> {
    const content = await this.verifyContentOwnership(id, senderId);

    if (dto.name !== undefined) content.name = dto.name;
    if (dto.title !== undefined) content.title = dto.title;
    if (dto.description !== undefined) content.description = dto.description;
    if (dto.type !== undefined) content.type = dto.type;
    if (dto.order !== undefined) content.order = dto.order;

    return this.contentRepository.save(content);
  }

  async remove(id: string, senderId: string): Promise<void> {
    const content = await this.contentRepository.findOne({
      where: { id, deletedAt: null },
      relations: [
        'message',
        'challenge',
        'challenge.questions',
        'challenge.questions.options',
        'task',
        'files',
        'experience',
      ],
    });

    if (!content) {
      throw new NotFoundException('Contenido no encontrado');
    }

    if (!content.experience || content.experience.senderId !== senderId) {
      throw new ForbiddenException('No tienes permiso para este contenido');
    }

    // Soft delete en cascada
    if (content.challenge?.questions) {
      for (const question of content.challenge.questions) {
        if (question.options?.length) {
          await this.answerOptionRepository.softRemove(question.options);
        }
      }
    }

    if (content.challenge?.questions?.length) {
      await this.questionRepository.softRemove(content.challenge.questions);
    }

    if (content.challenge) {
      await this.challengeRepository.softRemove(content.challenge);
    }

    if (content.task) {
      await this.taskRepository.softRemove(content.task);
    }

    if (content.message) {
      await this.messageRepository.softRemove(content.message);
    }

    if (content.files?.length) {
      await this.fileRepository.softRemove(content.files);
    }

    await this.contentRepository.softRemove(content);
  }

  async reorder(
    items: { id: string; order: number }[],
    senderId: string,
  ): Promise<void> {
    for (const item of items) {
      await this.verifyContentOwnership(item.id, senderId);
      await this.contentRepository.update(item.id, { order: item.order });
    }
  }
}
