import { SetMetadata } from '@nestjs/common';
import { SenderRole } from '../../senders/domain/entities/sender.entity';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: SenderRole[]) => SetMetadata(ROLES_KEY, roles);
