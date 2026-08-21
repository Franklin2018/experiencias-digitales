import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recipient } from '../../domain/entities/recipient.entity';
import { CreateRecipientDto } from '../../application/dto/create-recipient.dto';
import { UpdateRecipientDto } from '../../application/dto/update-recipient.dto';

@Injectable()
export class RecipientService {
  constructor(
    @InjectRepository(Recipient)
    private readonly recipientRepository: Repository<Recipient>,
  ) {}

  async create(createRecipientDto: CreateRecipientDto, senderId: string): Promise<Recipient> {
    const recipient = this.recipientRepository.create({
      ...createRecipientDto,
      senderId,
      birthday: createRecipientDto.birthday ? new Date(createRecipientDto.birthday) : null,
    });
    return this.recipientRepository.save(recipient);
  }

  async findAll(senderId: string): Promise<Recipient[]> {
    return this.recipientRepository.find({
      where: { senderId, deletedAt: null },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, senderId?: string): Promise<Recipient> {
    const where: any = { id, deletedAt: null };
    if (senderId) {
      where.senderId = senderId;
    }
    const recipient = await this.recipientRepository.findOne({ where });

    if (!recipient) {
      throw new NotFoundException(`Destinatario con ID "${id}" no encontrado`);
    }

    return recipient;
  }

  async update(id: string, updateRecipientDto: UpdateRecipientDto, senderId: string): Promise<Recipient> {
    const recipient = await this.findOne(id, senderId);
    const updateData: any = { ...updateRecipientDto };
    if (updateRecipientDto.birthday) {
      updateData.birthday = new Date(updateRecipientDto.birthday);
    }
    Object.assign(recipient, updateData);
    return this.recipientRepository.save(recipient);
  }

  async remove(id: string, senderId: string): Promise<void> {
    const recipient = await this.findOne(id, senderId);
    await this.recipientRepository.softRemove(recipient);
  }

  async validateOwnership(recipientId: string, senderId: string): Promise<Recipient> {
    const recipient = await this.recipientRepository.findOne({
      where: { id: recipientId, senderId, deletedAt: null },
    });

    if (!recipient) {
      throw new NotFoundException(`Destinatario con ID "${recipientId}" no encontrado`);
    }

    return recipient;
  }
}
