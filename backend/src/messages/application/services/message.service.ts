import { Injectable, NotFoundException, ConflictException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from '../../domain/entities/message.entity';
import { Content } from '../../../contents/domain/entities/content.entity';
import { CreateMessageDto } from '../dto/create-message.dto';
import { UpdateMessageDto } from '../dto/update-message.dto';

@Injectable()
export class MessageService {
  constructor(
    @InjectRepository(Message)
    private readonly messageRepository: Repository<Message>,
    @InjectRepository(Content)
    private readonly contentRepository: Repository<Content>,
  ) {}

  // ============================================================
  // HELPERS DE OWNERSHIP
  // ============================================================
  private async verifyMessageOwnership(
    messageId: string,
    senderId: string,
  ): Promise<Message> {
    const message = await this.messageRepository.findOne({
      where: { id: messageId, deletedAt: null },
      relations: ['content', 'content.experience'],
    });

    if (!message) {
      throw new NotFoundException('Mensaje no encontrado');
    }

    if (!message.content?.experience || message.content.experience.senderId !== senderId) {
      throw new ForbiddenException('No tienes permiso para este mensaje');
    }

    return message;
  }

  async create(dto: CreateMessageDto): Promise<Message> {
    // Verificar que el contenido existe
    const content = await this.contentRepository.findOne({
      where: { id: dto.contentId, deletedAt: null },
    });
    if (!content) {
      throw new NotFoundException('Contenido no encontrado');
    }

    // Verificar que no exista ya un mensaje para este contenido
    const existing = await this.messageRepository.findOne({
      where: { contentId: dto.contentId, deletedAt: null },
    });
    if (existing) {
      throw new ConflictException('Este contenido ya tiene un mensaje asociado');
    }

    const message = this.messageRepository.create({
      title: dto.title ?? null,
      text: dto.text,
      type: dto.type,
      contentId: dto.contentId,
    });

    return this.messageRepository.save(message);
  }

  async findAll(): Promise<Message[]> {
    return this.messageRepository.find({
      where: { deletedAt: null },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Message> {
    const message = await this.messageRepository.findOne({
      where: { id, deletedAt: null },
    });
    if (!message) {
      throw new NotFoundException('Mensaje no encontrado');
    }
    return message;
  }

  async findByContentId(contentId: string): Promise<Message | null> {
    return this.messageRepository.findOne({
      where: { contentId, deletedAt: null },
    });
  }

  async update(id: string, dto: UpdateMessageDto, senderId: string): Promise<Message> {
    const message = await this.verifyMessageOwnership(id, senderId);

    if (dto.title !== undefined) message.title = dto.title;
    if (dto.text !== undefined) message.text = dto.text;
    if (dto.type !== undefined) message.type = dto.type;

    return this.messageRepository.save(message);
  }

  async remove(id: string, senderId: string): Promise<void> {
    await this.verifyMessageOwnership(id, senderId);
    await this.messageRepository.softDelete(id);
  }
}