import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class ExperienceService {
  constructor(
    // @InjectRepository(Entity) private readonly repository: Repository<Entity>,
  ) {}
}
