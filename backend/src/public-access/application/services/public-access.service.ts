import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { Content } from '../../../contents/domain/entities/content.entity';
import { Task, TaskStatus } from '../../../tasks/domain/entities/task.entity';
import { Challenge } from '../../../challenges/domain/entities/challenge.entity';
import { Question } from '../../../challenges/domain/entities/question.entity';
import { AnswerOption } from '../../../challenges/domain/entities/answer-option.entity';
import { ResolveChallengeDto } from '../dto/resolve-challenge.dto';
import { ExperienceCompletedEvent } from '../../../notifications/domain/events/experience-completed.listener';

@Injectable()
export class PublicAccessService {
  constructor(
    @InjectRepository(Experience)
    private readonly experienceRepository: Repository<Experience>,
    @InjectRepository(Content)
    private readonly contentRepository: Repository<Content>,
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
    @InjectRepository(Challenge)
    private readonly challengeRepository: Repository<Challenge>,
    @InjectRepository(Question)
    private readonly questionRepository: Repository<Question>,
    @InjectRepository(AnswerOption)
    private readonly answerOptionRepository: Repository<AnswerOption>,
    private readonly eventEmitter: EventEmitter2,
  ) {}

/*   async getPublicExperience(slug: string): Promise<Experience> {
    const experience = await this.experienceRepository.findOne({
      where: { slug, deletedAt: null },
      relations: [
        'sender',
        'recipient',
        'contents',
        'contents.message',
        'contents.files',
        'contents.challenge',
        'contents.challenge.questions',
        'contents.challenge.questions.options',
        'contents.task',
      ],
      order: {
        contents: {
          order: 'ASC',
          challenge: {
            questions: {
              order: 'ASC',
              options: {
                order: 'ASC',
              },
            },
          },
        },
      },
    });

    if (!experience) {
      throw new NotFoundException('Experiencia no encontrada');
    }

    if (experience.contents) {
      experience.contents = experience.contents.filter(
        (c) => c.deletedAt === null,
      );
    }

    return experience;
  } */

async getPublicExperience(slug: string): Promise<Experience> {
    // 1. Cargar experiencia sin contents (evita bug de TypeORM con relaciones anidadas)
    const experience = await this.experienceRepository.findOne({
      where: { slug, deletedAt: null },
      relations: ['sender', 'experienceRecipients', 'experienceRecipients.recipient'],
    });

    if (!experience) {
      throw new NotFoundException('Experiencia no encontrada');
    }

    // 2. Cargar contents por separado con TODAS las relaciones necesarias
    const contents = await this.contentRepository.find({
      where: { experience: { id: experience.id }, deletedAt: null },
      relations: [
        'message',
        'files',
        'challenge',
        'challenge.questions',
        'challenge.questions.options',
        'task',
      ],
      order: {
        order: 'ASC',
        challenge: {
          questions: {
            order: 'ASC',
            options: {
              order: 'ASC',
            },
          },
        },
      },
    });

    // 3. Asignar manualmente
    experience.contents = contents;

    return experience;
  }
  
  async acceptTask(id: string): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id, deletedAt: null },
    });
    if (!task) {
      throw new NotFoundException('Reto no encontrado');
    }

    if (task.status !== TaskStatus.PENDING) {
      throw new BadRequestException('El reto ya ha sido procesado');
    }

    task.status = TaskStatus.ACCEPTED;
    task.acceptedAt = new Date();
    const saved = await this.taskRepository.save(task);

    const content = await this.contentRepository.findOne({
      where: { id: task.contentId },
      select: ['experience'],
    });

    const { TaskAcceptedEvent } = await import(
      '../../../tasks/domain/events/task-accepted.event'
    );
    this.eventEmitter.emit(
      'task.accepted',
      new TaskAcceptedEvent(saved.id, saved.contentId, content?.experience?.id || ''),
    );

    return saved;
  }

  async resolveChallenge(
    challengeId: string,
    dto: ResolveChallengeDto,
  ): Promise<{ success: boolean; correct: boolean }> {
    const challenge = await this.challengeRepository.findOne({
      where: { id: challengeId, deletedAt: null },
      relations: ['questions', 'questions.options'],
    });

    if (!challenge) {
      throw new NotFoundException('Desafío no encontrado');
    }

    const questions = challenge.questions || [];
    if (questions.length === 0) {
      throw new BadRequestException('El desafío no tiene preguntas');
    }

    if (dto.answers.length !== questions.length) {
      return { success: true, correct: false };
    }

    for (const question of questions) {
      const answer = dto.answers.find((a) => a.questionId === question.id);
      if (!answer) {
        return { success: true, correct: false };
      }

      const correctOption = question.options?.find((o) => o.isCorrect);
      if (!correctOption || correctOption.id !== answer.optionId) {
        return { success: true, correct: false };
      }
    }

    return { success: true, correct: true };
  }

  async completeExperience(slug: string): Promise<void> {
    const experience = await this.experienceRepository.findOne({
      where: { slug, deletedAt: null },
    });
    if (!experience) {
      throw new NotFoundException('Experiencia no encontrada');
    }

    this.eventEmitter.emit(
      'experience.completed',
      new ExperienceCompletedEvent(experience.id, slug),
    );
  }
}
