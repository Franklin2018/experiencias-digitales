import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Sender,
  SenderRole,
  SenderStatus,
} from '../../domain/entities/sender.entity';

export interface SenderListFilters {
  search?: string;
  status?: SenderStatus;
  role?: SenderRole;
  page?: number;
  limit?: number;
}

@Injectable()
export class SenderAdminService {
  constructor(
    @InjectRepository(Sender)
    private readonly senderRepository: Repository<Sender>,
  ) {}

  async findAll(filters: SenderListFilters) {
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 20;
    const skip = (page - 1) * limit;

    const query = this.senderRepository
      .createQueryBuilder('sender')
      .where('sender.deletedAt IS NULL');

    if (filters.search) {
      const search = `%${filters.search.toLowerCase()}%`;
      query.andWhere(
        '(LOWER(sender.name) LIKE :search OR LOWER(sender.email) LIKE :search)',
        { search },
      );
    }

    if (filters.status) {
      query.andWhere('sender.status = :status', { status: filters.status });
    }

    if (filters.role) {
      query.andWhere('sender.role = :role', { role: filters.role });
    }

    const [items, total] = await query
      .orderBy('sender.createdAt', 'DESC')
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return {
      items: items.map((s) => this.sanitizeSender(s)),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string) {
    const sender = await this.senderRepository.findOne({
      where: { id, deletedAt: null },
    });

    if (!sender) {
      throw new NotFoundException(`Sender con ID "${id}" no encontrado`);
    }

    return this.sanitizeSender(sender);
  }

  async activate(id: string) {
    const sender = await this.findOneRaw(id);

    if (sender.status === SenderStatus.ACTIVE) {
      throw new ConflictException('El sender ya está activo');
    }

    sender.status = SenderStatus.ACTIVE;
    const saved = await this.senderRepository.save(sender);
    return this.sanitizeSender(saved);
  }

  async block(id: string) {
    const sender = await this.findOneRaw(id);

    if (sender.status === SenderStatus.BLOCKED) {
      throw new ConflictException('El sender ya está bloqueado');
    }

    if (sender.role === SenderRole.ADMIN) {
      await this.ensureNotLastAdmin(id, 'bloquear');
    }

    sender.status = SenderStatus.BLOCKED;
    const saved = await this.senderRepository.save(sender);
    return this.sanitizeSender(saved);
  }

  async changeRole(id: string, newRole: SenderRole) {
    const sender = await this.findOneRaw(id);

    if (sender.role === newRole) {
      throw new ConflictException(`El sender ya tiene el rol ${newRole}`);
    }

    if (sender.role === SenderRole.ADMIN && newRole === SenderRole.SENDER) {
      await this.ensureNotLastAdmin(id, 'cambiar el rol');
    }

    sender.role = newRole;
    const saved = await this.senderRepository.save(sender);
    return this.sanitizeSender(saved);
  }

  async remove(id: string): Promise<void> {
    const sender = await this.findOneRaw(id);

    if (sender.role === SenderRole.ADMIN) {
      await this.ensureNotLastAdmin(id, 'eliminar');
    }

    await this.senderRepository.softRemove(sender);
  }

  // ============================================================
  // HELPERS
  // ============================================================
  private sanitizeSender(sender: Sender): Omit<Sender, 'passwordHash'> {
    const { passwordHash, ...rest } = sender;
    return rest;
  }

  private async findOneRaw(id: string): Promise<Sender> {
    const sender = await this.senderRepository.findOne({
      where: { id, deletedAt: null },
    });

    if (!sender) {
      throw new NotFoundException(`Sender con ID "${id}" no encontrado`);
    }

    return sender;
  }

  private async ensureNotLastAdmin(
    excludedId: string,
    action: string,
  ): Promise<void> {
    const activeAdminsCount = await this.senderRepository.count({
      where: {
        role: SenderRole.ADMIN,
        status: SenderStatus.ACTIVE,
        deletedAt: null,
      },
    });

    const otherActiveAdmins = await this.senderRepository.count({
      where: {
        id: excludedId,
        role: SenderRole.ADMIN,
        status: SenderStatus.ACTIVE,
        deletedAt: null,
      },
    });

    if (otherActiveAdmins === 1 && activeAdminsCount === 1) {
      throw new BadRequestException(
        `No se puede ${action} al último administrador activo de la plataforma`,
      );
    }
  }
}