import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as argon2 from 'argon2';
import { Sender, SenderRole, SenderStatus } from '../../../senders/domain/entities/sender.entity';
import { RefreshToken } from '../../domain/entities/refresh-token.entity';
import { RegisterDto } from '../../application/dto/register.dto';
import { LoginDto } from '../../application/dto/login.dto';

export interface TokenPayload {
  sub: string;
  role: SenderRole;
  name: string;
  email: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Sender)
    private readonly senderRepository: Repository<Sender>,
    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepository: Repository<RefreshToken>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  // ============================================================
  // REGISTRO
  // ============================================================
  async register(dto: RegisterDto): Promise<Sender> {
    const normalizedEmail = dto.email.toLowerCase().trim();

    const existing = await this.senderRepository.findOne({
      where: { email: normalizedEmail },
      withDeleted: true,
    });

    if (existing) {
      throw new ConflictException('El correo electrónico ya está registrado');
    }

    const passwordHash = await argon2.hash(dto.password, {
      type: argon2.argon2id,
    });

    const sender = this.senderRepository.create({
      name: dto.name.trim(),
      email: normalizedEmail,
      passwordHash,
      role: SenderRole.SENDER,
      status: SenderStatus.PENDING,
    });

    return this.senderRepository.save(sender);
  }

  // ============================================================
  // LOGIN
  // ============================================================
  async login(
    dto: LoginDto,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    const normalizedEmail = dto.email.toLowerCase().trim();

    const sender = await this.senderRepository.findOne({
      where: { email: normalizedEmail },
    });

    if (!sender) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const isPasswordValid = await argon2.verify(
      sender.passwordHash,
      dto.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    if (sender.status === SenderStatus.PENDING) {
      throw new ForbiddenException('Cuenta pendiente de activación');
    }
    if (sender.status === SenderStatus.BLOCKED) {
      throw new ForbiddenException('Cuenta bloqueada');
    }

    const payload: TokenPayload = { sub: sender.id, role: sender.role, name: sender.name, email: sender.email };
    const accessToken = this.jwtService.sign(payload);

    const refreshTokenValue = this.generateRefreshTokenValue();
    const refreshTokenHash = await argon2.hash(refreshTokenValue, {
      type: argon2.argon2id,
    });

    const refreshExpiresIn = this.configService.get<string>(
      'JWT_REFRESH_EXPIRES_IN',
      '7d',
    );
    const expiresAt = this.parseExpiration(refreshExpiresIn);

    const refreshToken = this.refreshTokenRepository.create({
      senderId: sender.id,
      tokenHash: refreshTokenHash,
      expiresAt,
      ipAddress: ipAddress || null,
      userAgent: userAgent || null,
    });

    await this.refreshTokenRepository.save(refreshToken);

    return { accessToken, refreshToken: refreshTokenValue };
  }

  // ============================================================
  // REFRESH
  // ============================================================
  async refresh(
    refreshTokenValue: string,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<{ accessToken: string; refreshToken: string }> {
    if (!refreshTokenValue) {
      throw new UnauthorizedException('Sesión inválida');
    }

    const tokens = await this.refreshTokenRepository.find({
      where: { revokedAt: null },
      relations: ['sender'],
    });

    let matchedToken: RefreshToken | null = null;

    for (const token of tokens) {
      const isMatch = await argon2.verify(token.tokenHash, refreshTokenValue);
      if (isMatch) {
        matchedToken = token;
        break;
      }
    }

    if (!matchedToken) {
      throw new UnauthorizedException('Sesión inválida');
    }

    if (new Date() > matchedToken.expiresAt) {
      throw new UnauthorizedException('Sesión expirada');
    }

    if (matchedToken.sender.status === SenderStatus.PENDING) {
      throw new ForbiddenException('Cuenta pendiente de activación');
    }
    if (matchedToken.sender.status === SenderStatus.BLOCKED) {
      throw new ForbiddenException('Cuenta bloqueada');
    }

    // Revocar token anterior
    matchedToken.revokedAt = new Date();
    await this.refreshTokenRepository.save(matchedToken);

    // Generar nuevos tokens
    const payload: TokenPayload = {
      sub: matchedToken.sender.id,
      role: matchedToken.sender.role,
      name: matchedToken.sender.name,
      email: matchedToken.sender.email,
    };
    const accessToken = this.jwtService.sign(payload);

    const newRefreshTokenValue = this.generateRefreshTokenValue();
    const newRefreshTokenHash = await argon2.hash(newRefreshTokenValue, {
      type: argon2.argon2id,
    });

    const refreshExpiresIn = this.configService.get<string>(
      'JWT_REFRESH_EXPIRES_IN',
      '7d',
    );
    const expiresAt = this.parseExpiration(refreshExpiresIn);

    const newRefreshToken = this.refreshTokenRepository.create({
      senderId: matchedToken.sender.id,
      tokenHash: newRefreshTokenHash,
      expiresAt,
      ipAddress: ipAddress || null,
      userAgent: userAgent || null,
    });

    await this.refreshTokenRepository.save(newRefreshToken);

    return { accessToken, refreshToken: newRefreshTokenValue };
  }

  // ============================================================
  // LOGOUT
  // ============================================================
  async logout(refreshTokenValue: string): Promise<void> {
    if (!refreshTokenValue) return;

    const tokens = await this.refreshTokenRepository.find({
      where: { revokedAt: null },
    });

    for (const token of tokens) {
      const isMatch = await argon2.verify(token.tokenHash, refreshTokenValue);
      if (isMatch) {
        token.revokedAt = new Date();
        await this.refreshTokenRepository.save(token);
        return;
      }
    }
  }

  // ============================================================
  // HELPERS
  // ============================================================
  private generateRefreshTokenValue(): string {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 64; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  private parseExpiration(exp: string): Date {
    const now = new Date();
    const match = exp.match(/^(\d+)([dhm])$/);
    if (!match) {
      return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    }
    const value = parseInt(match[1], 10);
    const unit = match[2];
    const multipliers: Record<string, number> = {
      m: 60 * 1000,
      h: 60 * 60 * 1000,
      d: 24 * 60 * 60 * 1000,
    };
    return new Date(now.getTime() + value * multipliers[unit]);
  }
}
