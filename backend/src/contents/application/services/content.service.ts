import { Injectable, NotFoundException } from '@nestjs/common';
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

/*   async create(dto: CreateContentDto): Promise<Content> {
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
  } */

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
      experience: { id: dto.experienceId } as Experience,  // ← cambiado
      order: dto.order ?? 0,
    });

    return this.contentRepository.save(content);
  }

  /* async findAll(experienceId?: string): Promise<Content[]> {
    const where: any = { deletedAt: null };
    if (experienceId) {
      where.experienceId = experienceId;
    }
    return this.contentRepository.find({
      where,
      order: { order: 'ASC' },
      relations: ['files', 'message', 'challenge', 'task'],
    });
  } */
  async findAll(experienceId?: string): Promise<Content[]> {
    const where: any = { deletedAt: null };
    if (experienceId) {
      where.experience = { id: experienceId };  // ← cambiado
    }
    return this.contentRepository.find({
      where,
      order: { order: 'ASC' },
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
    const content = await this.contentRepository.findOne({
      where: { id, deletedAt: null },
      relations: [
        'message',
        'challenge',
        'challenge.questions',
        'challenge.questions.options',
        'task',
        'files',
      ],
    });

    if (!content) {
      throw new NotFoundException('Contenido no encontrado');
    }

    // 1. Soft delete de AnswerOptions
    if (content.challenge?.questions) {
      for (const question of content.challenge.questions) {
        if (question.options?.length) {
          await this.answerOptionRepository.softRemove(question.options);
        }
      }
    }

    // 2. Soft delete de Questions
    if (content.challenge?.questions?.length) {
      await this.questionRepository.softRemove(content.challenge.questions);
    }

    // 3. Soft delete de Challenge
    if (content.challenge) {
      await this.challengeRepository.softRemove(content.challenge);
    }

    // 4. Soft delete de Task
    if (content.task) {
      await this.taskRepository.softRemove(content.task);
    }

    // 5. Soft delete de Message
    if (content.message) {
      await this.messageRepository.softRemove(content.message);
    }

    // 6. Soft delete de Files
    if (content.files?.length) {
      await this.fileRepository.softRemove(content.files);
    }

    // 7. Soft delete de Content
    await this.contentRepository.softRemove(content);
  }

  async reorder(items: { id: string; order: number }[]): Promise<void> {
    for (const item of items) {
      await this.contentRepository.update(item.id, { order: item.order });
    }
  }
}
