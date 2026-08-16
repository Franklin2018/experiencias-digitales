import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Task, TaskStatus } from '../../domain/entities/task.entity';
import { Content } from '../../../contents/domain/entities/content.entity';
import { CreateTaskDto } from '../dto/create-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';
import { TaskAcceptedEvent } from '../../domain/events/task-accepted.event';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
    @InjectRepository(Content)
    private readonly contentRepository: Repository<Content>,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(dto: CreateTaskDto): Promise<Task> {
    const content = await this.contentRepository.findOne({
      where: { id: dto.contentId, deletedAt: null },
    });
    if (!content) {
      throw new NotFoundException('Contenido no encontrado');
    }

    const existing = await this.taskRepository.findOne({
      where: { contentId: dto.contentId, deletedAt: null },
    });
    if (existing) {
      throw new BadRequestException('Este contenido ya tiene un reto asociado');
    }

    const task = this.taskRepository.create({
      context: dto.context,
      contentId: dto.contentId,
      status: TaskStatus.PENDING,
    });

    return this.taskRepository.save(task);
  }

  async findAll(contentId?: string): Promise<Task[]> {
    const where: any = { deletedAt: null };
    if (contentId) {
      where.contentId = contentId;
    }
    return this.taskRepository.find({
      where,
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id, deletedAt: null },
    });
    if (!task) {
      throw new NotFoundException('Reto no encontrado');
    }
    return task;
  }

  async update(id: string, dto: UpdateTaskDto): Promise<Task> {
    const task = await this.findOne(id);
    if (dto.context !== undefined) {
      task.context = dto.context;
    }
    return this.taskRepository.save(task);
  }

  async remove(id: string): Promise<void> {
    const task = await this.findOne(id);
    await this.taskRepository.softRemove(task);
  }

  async accept(id: string): Promise<Task> {
    const task = await this.findOne(id);

    if (task.status !== TaskStatus.PENDING) {
      throw new BadRequestException('El reto ya ha sido procesado');
    }

    task.status = TaskStatus.ACCEPTED;
    task.acceptedAt = new Date();

    const saved = await this.taskRepository.save(task);

    // Cargar el contenido con su relación experience
    const content = await this.contentRepository.findOne({
      where: { id: task.contentId, deletedAt: null },
      relations: ['experience'],
    });

    if (!content || !content.experience) {
      throw new NotFoundException('Contenido o experiencia asociada no encontrada');
    }

    this.eventEmitter.emit(
      'task.accepted',
      new TaskAcceptedEvent(saved.id, saved.contentId, content.experience.id),
    );

    return saved;
  }

  async cancel(id: string): Promise<Task> {
    const task = await this.findOne(id);

    if (task.status !== TaskStatus.PENDING) {
      throw new BadRequestException('El reto ya ha sido procesado');
    }

    return task;
  }
}
