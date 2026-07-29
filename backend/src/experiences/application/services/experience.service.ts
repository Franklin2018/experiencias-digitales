import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Experience, ExperienceStatus } from '../../domain/entities/experience.entity';
import { ExperienceRecipient } from '../../domain/entities/experience-recipient.entity';
import { CreateExperienceDto } from '../../application/dto/create-experience.dto';
import { UpdateExperienceDto } from '../../application/dto/update-experience.dto';
import { SenderService } from '../../../senders/application/services/sender.service';
import { RecipientService } from '../../../recipients/application/services/recipient.service';
import { QueryFailedError } from 'typeorm';

@Injectable()
export class ExperienceService {
  constructor(
    @InjectRepository(Experience)
    private readonly experienceRepository: Repository<Experience>,
    @InjectRepository(ExperienceRecipient)
    private readonly experienceRecipientRepository: Repository<ExperienceRecipient>,
    private readonly senderService: SenderService,
    private readonly recipientService: RecipientService,
  ) {}

  async create(createExperienceDto: CreateExperienceDto): Promise<Experience> {
    // Validar que el remitente existe
    await this.senderService.findOne(createExperienceDto.senderId);

    // Validar que el destinatario existe
    await this.recipientService.findOne(createExperienceDto.recipientId);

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

    // console.log('Slug buscado:', slug);
    // console.log('Resultado de búsqueda:', existingSlug);

    if (existingSlug) {
      throw new ConflictException(
      'La dirección URL elegida ya fue utilizada anteriormente. Por favor selecciona otra dirección.'
    );
}

    const experience = this.experienceRepository.create({
      name: createExperienceDto.name,
      slug,
      description: createExperienceDto.description || null,
      eventDate: createExperienceDto.eventDate ?? null,
      status: ExperienceStatus.DRAFT,
      senderId: createExperienceDto.senderId,
    });

       let savedExperience: Experience;

    try {
      savedExperience = await this.experienceRepository.save(experience);
    } catch (error) {
      if (error instanceof QueryFailedError) {
        const dbError = error.driverError as { code?: string };
      
        if (dbError.code === 'ER_DUP_ENTRY') {
          throw new ConflictException(
            'La dirección URL elegida ya fue utilizada anteriormente. Por favor selecciona otra dirección.'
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

    return this.findOne(savedExperience.id);
  }

    async findAll(): Promise<Experience[]> {
  const experiences = await this.experienceRepository.find({
    where: { deletedAt: null },
    relations: ['sender', 'experienceRecipients', 'experienceRecipients.recipient'],
    order: { createdAt: 'DESC' },
  });

  return experiences;
}

  async findOne(id: string): Promise<Experience> {
    const experience = await this.experienceRepository.findOne({
      where: { id, deletedAt: null },
      relations: ['sender', 'experienceRecipients', 'experienceRecipients.recipient'],
    });

    if (!experience) {
      throw new NotFoundException(`Experiencia con ID "${id}" no encontrada`);
    }

    return experience;
  }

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

  async update(id: string, updateExperienceDto: UpdateExperienceDto): Promise<Experience> {
    const experience = await this.findOne(id);

    // No permitir modificar slug si la experiencia ya está publicada
    if (experience.status !== ExperienceStatus.DRAFT) {
      throw new BadRequestException('No se puede modificar una experiencia que ya ha sido publicada');
    }

    // const updateData: any = { ...updateExperienceDto };
    // if (updateExperienceDto.eventDate) {
    //   updateData.eventDate = new Date(updateExperienceDto.eventDate);
    // }

    // Object.assign(experience, updateData);
    // return this.experienceRepository.save(experience);
    // Actualizar nombre
if (updateExperienceDto.name !== undefined) {
  experience.name = updateExperienceDto.name;
}

// Actualizar descripción
if (updateExperienceDto.description !== undefined) {
  experience.description = updateExperienceDto.description;
}

// Actualizar fecha
if (updateExperienceDto.eventDate !== undefined) {
  experience.eventDate = updateExperienceDto.eventDate || null;
}

// Actualizar remitente
if (
  updateExperienceDto.senderId !== undefined &&
  updateExperienceDto.senderId !== experience.senderId
) {
  await this.senderService.findOne(updateExperienceDto.senderId);

  experience.senderId = updateExperienceDto.senderId;

  // Evita que TypeORM priorice la relación cargada
  await this.experienceRepository.update(id, {
  senderId: updateExperienceDto.senderId,
});
}

await this.experienceRepository.save(experience);

// Actualizar destinatario
if (updateExperienceDto.recipientId !== undefined) {
  await this.recipientService.findOne(updateExperienceDto.recipientId);

  const experienceRecipient = await this.experienceRecipientRepository.findOne({
    where: { experienceId: experience.id },
  });

  if (experienceRecipient) {
    experienceRecipient.recipientId = updateExperienceDto.recipientId;
    await this.experienceRecipientRepository.save(experienceRecipient);
  }
}

return this.findOne(id);
  }

  async publish(id: string): Promise<Experience> {
    const experience = await this.findOne(id);

    if (experience.status !== ExperienceStatus.DRAFT) {
      throw new BadRequestException('Solo las experiencias en estado "draft" pueden ser publicadas');
    }

    // Validar que tenga al menos un contenido
    const contentsCount = await this.experienceRepository
      .createQueryBuilder('experience')
      .leftJoin('experience.contents', 'content')
      .where('experience.id = :id', { id })
      .andWhere('content.deletedAt IS NULL')
      .getCount();

    // Para el MVP, permitimos publicar sin contenidos (el remitente los agrega después)
    // En versiones futuras, descomentar la validación:
    // if (contentsCount === 0) {
    //   throw new BadRequestException('La experiencia debe tener al menos un contenido antes de publicarse');
    // }

    experience.status = ExperienceStatus.READY;
    return this.experienceRepository.save(experience);
  }

  async remove(id: string): Promise<void> {
    const experience = await this.findOne(id);
    await this.experienceRepository.softRemove(experience);
  }

  private generateSlug(name: string): string {
    const baseSlug = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Eliminar acentos
      .replace(/[^a-z0-9\s-]/g, '') // Eliminar caracteres especiales
      .trim()
      .replace(/\s+/g, '-'); // Reemplazar espacios por guiones

    return `${baseSlug}-${Date.now()}`;
  }
}
