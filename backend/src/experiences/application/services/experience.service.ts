import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Experience, ExperienceStatus } from '../../domain/entities/experience.entity';
import { ExperienceRecipient } from '../../domain/entities/experience-recipient.entity';
import { CreateExperienceDto } from '../../application/dto/create-experience.dto';
import { UpdateExperienceDto } from '../../application/dto/update-experience.dto';
import { RecipientService } from '../../../recipients/application/services/recipient.service';
import { QueryFailedError } from 'typeorm';

@Injectable()
export class ExperienceService {
  constructor(
    @InjectRepository(Experience)
    private readonly experienceRepository: Repository<Experience>,
    @InjectRepository(ExperienceRecipient)
    private readonly experienceRecipientRepository: Repository<ExperienceRecipient>,
    private readonly recipientService: RecipientService,
  ) {}

  // ============================================================
  // CREATE
  // ============================================================
  async create(
    createExperienceDto: CreateExperienceDto,
    senderId: string,
  ): Promise<Experience> {
    // Validar que el destinatario existe Y pertenece al sender autenticado
    await this.recipientService.validateOwnership(
      createExperienceDto.recipientId,
      senderId,
    );

    // Validación de respaldo: fecha del evento no puede ser anterior a hoy
    if (createExperienceDto.eventDate) {
      this.validateEventDate(createExperienceDto.eventDate);
    }

    // Generar slug automáticamente si no se proporciona
    let slug = createExperienceDto.slug;
    if (!slug) {
      slug = this.generateSlug(createExperienceDto.name);
    }

    // Verificar que el slug sea único
    const existingSlug = await this.experienceRepository.findOne({
      where: { slug },
      withDeleted: true,
    });

    if (existingSlug) {
      throw new ConflictException(
        'La dirección URL elegida ya fue utilizada anteriormente. Por favor selecciona otra dirección.',
      );
    }

    const experience = this.experienceRepository.create({
      name: createExperienceDto.name,
      slug,
      description: createExperienceDto.description || null,
      eventDate: createExperienceDto.eventDate ?? null,
      status: ExperienceStatus.DRAFT,
      senderId, // ← del token, no del DTO
    });

    let savedExperience: Experience;

    try {
      savedExperience = await this.experienceRepository.save(experience);
    } catch (error) {
      if (error instanceof QueryFailedError) {
        const dbError = error.driverError as { code?: string };
        if (dbError.code === 'ER_DUP_ENTRY') {
          throw new ConflictException(
            'La dirección URL elegida ya fue utilizada anteriormente. Por favor selecciona otra dirección.',
          );
        }
      }
      throw error;
    }

    // Crear relación con el destinatario
    const experienceRecipient = this.experienceRecipientRepository.create({
      experienceId: savedExperience.id,
      recipientId: createExperienceDto.recipientId,
    });
    await this.experienceRecipientRepository.save(experienceRecipient);

    return this.findOne(savedExperience.id, senderId);
  }

  // ============================================================
  // FIND ALL (filtrado por sender)
  // ============================================================
  async findAll(senderId: string): Promise<Experience[]> {
    return this.experienceRepository.find({
      where: { senderId, deletedAt: null },
      relations: ['sender', 'experienceRecipients', 'experienceRecipients.recipient'],
      order: { createdAt: 'DESC' },
    });
  }

  // ============================================================
  // FIND ONE (con verificación de ownership)
  // ============================================================
  async findOne(id: string, senderId: string): Promise<Experience> {
    const experience = await this.experienceRepository.findOne({
      where: { id, deletedAt: null },
      relations: ['sender', 'experienceRecipients', 'experienceRecipients.recipient'],
    });

    if (!experience) {
      throw new NotFoundException(`Experiencia con ID "${id}" no encontrada`);
    }

    if (experience.senderId !== senderId) {
      throw new ForbiddenException('No tienes permiso para acceder a esta experiencia');
    }

    return experience;
  }

  // ============================================================
  // FIND BY SLUG (público, no requiere ownership)
  // ============================================================
  async findBySlug(slug: string): Promise<Experience> {
    const experience = await this.experienceRepository.findOne({
      where: { slug, deletedAt: null },
      relations: ['sender', 'experienceRecipients', 'experienceRecipients.recipient', 'contents'],
    });

    if (!experience) {
      throw new NotFoundException(`Experiencia con slug "${slug}" no encontrada`);
    }

    return experience;
  }

  // ============================================================
  // UPDATE
  // ============================================================
  async update(
    id: string,
    updateExperienceDto: UpdateExperienceDto,
    senderId: string,
  ): Promise<Experience> {
    const experience = await this.findOne(id, senderId);

    // No permitir modificar slug si la experiencia ya está publicada
    if (experience.status !== ExperienceStatus.DRAFT) {
      throw new BadRequestException(
        'No se puede modificar una experiencia que ya ha sido publicada',
      );
    }

    // Validación de respaldo: fecha del evento no puede ser anterior a hoy
    if (updateExperienceDto.eventDate) {
      this.validateEventDate(updateExperienceDto.eventDate);
    }

    if (updateExperienceDto.name !== undefined) {
      experience.name = updateExperienceDto.name;
    }

    if (updateExperienceDto.description !== undefined) {
      experience.description = updateExperienceDto.description;
    }

    if (updateExperienceDto.eventDate !== undefined) {
      experience.eventDate = updateExperienceDto.eventDate || null;
    }

    await this.experienceRepository.save(experience);

    // Actualizar destinatario (con validación de ownership)
    if (updateExperienceDto.recipientId !== undefined) {
      await this.recipientService.validateOwnership(
        updateExperienceDto.recipientId,
        senderId,
      );

      const experienceRecipient = await this.experienceRecipientRepository.findOne({
        where: { experienceId: experience.id },
      });

      if (experienceRecipient) {
        experienceRecipient.recipientId = updateExperienceDto.recipientId;
        await this.experienceRecipientRepository.save(experienceRecipient);
      }
    }

    return this.findOne(id, senderId);
  }

  // ============================================================
  // PUBLISH
  // ============================================================
  async publish(id: string, senderId: string): Promise<Experience> {
    const experience = await this.findOne(id, senderId);

    if (experience.status !== ExperienceStatus.DRAFT) {
      throw new BadRequestException(
        'Solo las experiencias en estado "draft" pueden ser publicadas',
      );
    }

    experience.status = ExperienceStatus.READY;
    return this.experienceRepository.save(experience);
  }

  // ============================================================
  // REMOVE
  // ============================================================
  async remove(id: string, senderId: string): Promise<void> {
    const experience = await this.findOne(id, senderId);
    await this.experienceRepository.softRemove(experience);
  }

  // ============================================================
  // HELPERS
  // ============================================================
  private generateSlug(name: string): string {
    const baseSlug = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');

    return `${baseSlug}-${Date.now()}`;
  }

  private validateEventDate(eventDate: string): void {
    const inputDate = new Date(eventDate + 'T00:00:00');
    if (isNaN(inputDate.getTime())) {
      throw new BadRequestException('La fecha del evento no es válida');
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (inputDate.getTime() < today.getTime()) {
      throw new BadRequestException(
        'La fecha del evento no puede ser anterior a hoy',
      );
    }
  }
}
