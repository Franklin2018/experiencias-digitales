import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Challenge, ChallengeType } from '../../domain/entities/challenge.entity';
import { Question } from '../../domain/entities/question.entity';
import { AnswerOption } from '../../domain/entities/answer-option.entity';
import { Content } from '../../../contents/domain/entities/content.entity';
import { CreateChallengeDto } from '../dto/create-challenge.dto';
import { UpdateChallengeDto } from '../dto/update-challenge.dto';
import { CreateQuestionDto } from '../dto/create-question.dto';
import { UpdateQuestionDto } from '../dto/update-question.dto';
import { CreateAnswerOptionDto } from '../dto/create-answer-option.dto';
import { UpdateAnswerOptionDto } from '../dto/update-answer-option.dto';
import { ValidateAnswerDto } from '../dto/validate-answer.dto';
import { ResolveChallengeDto } from '../dto/resolve-challenge.dto';
import { ChallengeCompletedEvent } from '../../domain/events/challenge-completed.event';

@Injectable()
export class ChallengeService {
  constructor(
    @InjectRepository(Challenge)
    private readonly challengeRepository: Repository<Challenge>,
    @InjectRepository(Question)
    private readonly questionRepository: Repository<Question>,
    @InjectRepository(AnswerOption)
    private readonly answerOptionRepository: Repository<AnswerOption>,
    @InjectRepository(Content)
    private readonly contentRepository: Repository<Content>,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  // ==========================================================
  // CHALLENGE CRUD
  // ==========================================================

  async create(dto: CreateChallengeDto): Promise<Challenge> {
    const content = await this.contentRepository.findOne({
      where: { id: dto.contentId, deletedAt: null },
    });
    if (!content) {
      throw new NotFoundException('Contenido no encontrado');
    }

    const existing = await this.challengeRepository.findOne({
      where: { contentId: dto.contentId, deletedAt: null },
    });
    if (existing) {
      throw new ConflictException('Este contenido ya tiene un desafío asociado');
    }

    const challenge = this.challengeRepository.create({
      type: dto.type ?? ChallengeType.QUESTIONS,
      description: dto.description ?? null,
      contentId: dto.contentId,
    });

    return this.challengeRepository.save(challenge);
  }

  async findAll(): Promise<Challenge[]> {
    return this.challengeRepository.find({
      where: { deletedAt: null },
      relations: ['questions', 'questions.options'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Challenge> {
    const challenge = await this.challengeRepository.findOne({
      where: { id, deletedAt: null },
      relations: ['questions', 'questions.options'],
    });
    if (!challenge) {
      throw new NotFoundException('Desafío no encontrado');
    }
    return challenge;
  }

  async findByContentId(contentId: string): Promise<Challenge | null> {
    return this.challengeRepository.findOne({
      where: { contentId, deletedAt: null },
      relations: ['questions', 'questions.options'],
    });
  }

  async update(id: string, dto: UpdateChallengeDto): Promise<Challenge> {
    const challenge = await this.findOne(id);

    if (dto.type !== undefined) challenge.type = dto.type;
    if (dto.description !== undefined) challenge.description = dto.description;

    return this.challengeRepository.save(challenge);
  }

  async remove(id: string): Promise<void> {
    const challenge = await this.findOne(id);

    // Soft delete en cascada lógica: questions y answer_options
    if (challenge.questions) {
      for (const question of challenge.questions) {
        if (question.options) {
          for (const option of question.options) {
            await this.answerOptionRepository.softDelete(option.id);
          }
        }
        await this.questionRepository.softDelete(question.id);
      }
    }

    await this.challengeRepository.softDelete(id);
  }

  // ==========================================================
  // QUESTION CRUD
  // ==========================================================

  async createQuestion(dto: CreateQuestionDto): Promise<Question> {
    const challenge = await this.challengeRepository.findOne({
      where: { id: dto.challengeId, deletedAt: null },
    });
    if (!challenge) {
      throw new NotFoundException('Desafío no encontrado');
    }

    const question = this.questionRepository.create({
      statement: dto.statement,
      order: dto.order ?? 0,
      challengeId: dto.challengeId,
    });

    return this.questionRepository.save(question);
  }

  async findAllQuestions(challengeId?: string): Promise<Question[]> {
    const where: any = { deletedAt: null };
    if (challengeId) {
      where.challengeId = challengeId;
    }
    return this.questionRepository.find({
      where,
      relations: ['options'],
      order: { order: 'ASC' },
    });
  }

  async findOneQuestion(id: string): Promise<Question> {
    const question = await this.questionRepository.findOne({
      where: { id, deletedAt: null },
      relations: ['options'],
    });
    if (!question) {
      throw new NotFoundException('Pregunta no encontrada');
    }
    return question;
  }

  async updateQuestion(id: string, dto: UpdateQuestionDto): Promise<Question> {
    const question = await this.findOneQuestion(id);

    if (dto.statement !== undefined) question.statement = dto.statement;
    if (dto.order !== undefined) question.order = dto.order;

    return this.questionRepository.save(question);
  }

  async removeQuestion(id: string): Promise<void> {
    const question = await this.findOneQuestion(id);

    // Soft delete en cascada de opciones
    if (question.options) {
      for (const option of question.options) {
        await this.answerOptionRepository.softDelete(option.id);
      }
    }

    await this.questionRepository.softDelete(id);
  }

  async reorderQuestions(items: { id: string; order: number }[]): Promise<void> {
    for (const item of items) {
      await this.questionRepository.update(item.id, { order: item.order });
    }
  }

  // ==========================================================
  // ANSWER OPTION CRUD
  // ==========================================================

  async createAnswerOption(dto: CreateAnswerOptionDto): Promise<AnswerOption> {
    const question = await this.questionRepository.findOne({
      where: { id: dto.questionId, deletedAt: null },
      relations: ['options'],
    });
    if (!question) {
      throw new NotFoundException('Pregunta no encontrada');
    }

    // Validar límite de opciones (máximo 5)
    const currentOptions = question.options?.filter(o => !o.deletedAt) ?? [];
    if (currentOptions.length >= 5) {
      throw new BadRequestException('Una pregunta no puede tener más de 5 opciones');
    }

    // Si la nueva opción es correcta, verificar que no exista otra correcta
    if (dto.isCorrect) {
      const hasCorrect = currentOptions.some(o => o.isCorrect);
      if (hasCorrect) {
        throw new BadRequestException('Esta pregunta ya tiene una opción correcta definida');
      }
    }

    const option = this.answerOptionRepository.create({
      text: dto.text,
      isCorrect: dto.isCorrect ?? false,
      order: dto.order ?? 0,
      questionId: dto.questionId,
    });

    return this.answerOptionRepository.save(option);
  }

  async findAllAnswerOptions(questionId?: string): Promise<AnswerOption[]> {
    const where: any = { deletedAt: null };
    if (questionId) {
      where.questionId = questionId;
    }
    return this.answerOptionRepository.find({
      where,
      order: { order: 'ASC' },
    });
  }

  async findOneAnswerOption(id: string): Promise<AnswerOption> {
    const option = await this.answerOptionRepository.findOne({
      where: { id, deletedAt: null },
    });
    if (!option) {
      throw new NotFoundException('Opción de respuesta no encontrada');
    }
    return option;
  }

  async updateAnswerOption(id: string, dto: UpdateAnswerOptionDto): Promise<AnswerOption> {
    const option = await this.findOneAnswerOption(id);

    // Si se intenta marcar como correcta, verificar que no exista otra correcta
    if (dto.isCorrect === true && !option.isCorrect) {
      const question = await this.questionRepository.findOne({
        where: { id: option.questionId, deletedAt: null },
        relations: ['options'],
      });
      if (question) {
        const hasCorrect = question.options?.some(
          o => o.id !== id && o.isCorrect && !o.deletedAt,
        );
        if (hasCorrect) {
          throw new BadRequestException('Esta pregunta ya tiene una opción correcta definida');
        }
      }
    }

    if (dto.text !== undefined) option.text = dto.text;
    if (dto.isCorrect !== undefined) option.isCorrect = dto.isCorrect;
    if (dto.order !== undefined) option.order = dto.order;

    return this.answerOptionRepository.save(option);
  }

  async removeAnswerOption(id: string): Promise<void> {
    await this.findOneAnswerOption(id);
    await this.answerOptionRepository.softDelete(id);
  }

  async reorderAnswerOptions(items: { id: string; order: number }[]): Promise<void> {
    for (const item of items) {
      await this.answerOptionRepository.update(item.id, { order: item.order });
    }
  }

  // ==========================================================
  // VALIDACIÓN DE RESPUESTAS
  // ==========================================================

  async validateAnswer(challengeId: string, dto: ValidateAnswerDto): Promise<{ isCorrect: boolean }> {
    const challenge = await this.findOne(challengeId);

    const question = challenge.questions?.find(q => q.id === dto.questionId);
    if (!question) {
      throw new NotFoundException('Pregunta no encontrada en este desafío');
    }

    const option = question.options?.find(o => o.id === dto.optionId);
    if (!option) {
      throw new NotFoundException('Opción de respuesta no encontrada en esta pregunta');
    }

    return { isCorrect: option.isCorrect };
  }

  // ==========================================================
  // RESOLUCIÓN DE DESAFÍO
  // ==========================================================

  async resolve(challengeId: string, dto: ResolveChallengeDto): Promise<{
    isCompleted: boolean;
    correctCount: number;
    totalQuestions: number;
  }> {
    const challenge = await this.findOne(challengeId);

    const questions = challenge.questions ?? [];
    if (questions.length === 0) {
      throw new BadRequestException('El desafío no tiene preguntas configuradas');
    }

    // Validar que cada pregunta tenga entre 2 y 5 opciones y exactamente 1 correcta
    for (const question of questions) {
      const options = question.options?.filter(o => !o.deletedAt) ?? [];
      if (options.length < 2) {
        throw new BadRequestException(
          `La pregunta "${question.statement}" debe tener al menos 2 opciones`,
        );
      }
      if (options.length > 5) {
        throw new BadRequestException(
          `La pregunta "${question.statement}" no puede tener más de 5 opciones`,
        );
      }
      const correctCount = options.filter(o => o.isCorrect).length;
      if (correctCount !== 1) {
        throw new BadRequestException(
          `La pregunta "${question.statement}" debe tener exactamente una opción correcta`,
        );
      }
    }

    let correctCount = 0;
    const totalQuestions = questions.length;

    for (const answer of dto.answers) {
      const question = questions.find(q => q.id === answer.questionId);
      if (!question) continue;

      const option = question.options?.find(o => o.id === answer.optionId);
      if (option && option.isCorrect) {
        correctCount++;
      }
    }

    const isCompleted = correctCount === totalQuestions;

    if (isCompleted) {
      this.eventEmitter.emit(
        'challenge.completed',
        new ChallengeCompletedEvent(challenge.id, challenge.contentId),
      );
    }

    return {
      isCompleted,
      correctCount,
      totalQuestions,
    };
  }
}
