import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class MessageService {
  constructor(
    // @InjectRepository(Entity) private readonly repository: Repository<Entity>,
  ) {}
}
