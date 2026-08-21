import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sender } from '../../domain/entities/sender.entity';
import { CreateSenderDto } from '../../application/dto/create-sender.dto';
import { UpdateSenderDto } from '../../application/dto/update-sender.dto';

@Injectable()
export class SenderService {
  constructor(
    @InjectRepository(Sender)
    private readonly senderRepository: Repository<Sender>,
  ) {}

  async create(createSenderDto: CreateSenderDto): Promise<Sender> {
    const sender = this.senderRepository.create(createSenderDto);
    return this.senderRepository.save(sender);
  }

  async findAll(): Promise<Sender[]> {
    return this.senderRepository.find({
      where: { deletedAt: null },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Sender> {
    const sender = await this.senderRepository.findOne({
      where: { id, deletedAt: null },
    });

    if (!sender) {
      throw new NotFoundException(`Remitente con ID "${id}" no encontrado`);
    }

    return sender;
  }

  async findByEmail(email: string): Promise<Sender | null> {
    return this.senderRepository.findOne({
      where: { email: email.toLowerCase().trim() },
    });
  }

  async update(id: string, updateSenderDto: UpdateSenderDto): Promise<Sender> {
    const sender = await this.findOne(id);
    Object.assign(sender, updateSenderDto);
    return this.senderRepository.save(sender);
  }

  async remove(id: string): Promise<void> {
    const sender = await this.findOne(id);
    await this.senderRepository.softRemove(sender);
  }
}
