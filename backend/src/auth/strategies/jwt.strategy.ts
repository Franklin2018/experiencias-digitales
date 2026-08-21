import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sender, SenderStatus } from '../../senders/domain/entities/sender.entity';
import { TokenPayload } from '../application/services/auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    @InjectRepository(Sender)
    private readonly senderRepository: Repository<Sender>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET')!,
    });
  }

  async validate(payload: TokenPayload) {
    const sender = await this.senderRepository.findOne({
      where: { id: payload.sub },
    });

    if (!sender) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    if (sender.status !== SenderStatus.ACTIVE) {
      throw new UnauthorizedException('Cuenta inactiva');
    }

    if (sender.deletedAt) {
      throw new UnauthorizedException('Cuenta eliminada');
    }

    return sender;
  }
}
