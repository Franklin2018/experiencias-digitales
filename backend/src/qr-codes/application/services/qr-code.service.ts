import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import * as QRCode from 'qrcode';
import { QrCode } from '../../domain/entities/qr-code.entity';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { CloudinaryService } from '../../../files/infrastructure/services/cloudinary.service';
import { QrCodeResponseDto } from '../dto/qr-code-response.dto';

@Injectable()
export class QrCodeService {
  constructor(
    @InjectRepository(QrCode)
    private readonly qrCodeRepository: Repository<QrCode>,
    @InjectRepository(Experience)
    private readonly experienceRepository: Repository<Experience>,
    private readonly cloudinaryService: CloudinaryService,
    private readonly configService: ConfigService,
  ) {}

  async generate(experienceId: string): Promise<QrCodeResponseDto> {
    const experience = await this.experienceRepository.findOne({
      where: { id: experienceId, deletedAt: null },
      relations: ['experienceRecipients', 'experienceRecipients.recipient'],
    });

    if (!experience) {
      throw new NotFoundException('Experiencia no encontrada');
    }

    // Verificar si ya existe un QR para esta experiencia
    const existing = await this.qrCodeRepository.findOne({
      where: { experience: { id: experienceId }, deletedAt: null },
    });

    if (existing) {
      throw new ConflictException(
        'Esta experiencia ya tiene un código QR generado. Elimínalo primero para generar uno nuevo.',
      );
    }

    const frontendUrl = this.configService.get<string>('FRONTEND_URL') || 'http://localhost:4200';
    const publicUrl = `${frontendUrl}/experiences/${experience.slug}`;

    // Generar QR como buffer PNG
    const qrBuffer = await QRCode.toBuffer(publicUrl, {
      type: 'png',
      width: 512,
      margin: 2,
      color: {
        dark: '#6366f1',
        light: '#ffffff',
      },
    });

    // Crear objeto compatible con Express.Multer.File
    const fakeFile = {
      buffer: qrBuffer,
      originalname: `qr-${experience.slug}.png`,
      mimetype: 'image/png',
      size: qrBuffer.length,
      fieldname: 'file',
      encoding: '7bit',
      stream: undefined,
      destination: '',
      filename: '',
      path: '',
    } as Express.Multer.File;

    // Subir a Cloudinary
    const uploadResult = await this.cloudinaryService.uploadFile(
      fakeFile,
      'experiencias_digitales/qr_codes',
    );

    // Guardar en BD usando la relación
    const qrCode = this.qrCodeRepository.create({
      experience: { id: experienceId } as Experience,
      imageUrl: uploadResult.secure_url,
      publicId: uploadResult.public_id,
    });

    const saved = await this.qrCodeRepository.save(qrCode);

    return this.toResponseDto(saved, experienceId);
  }

  async findByExperience(experienceId: string): Promise<QrCodeResponseDto | null> {
    const qrCode = await this.qrCodeRepository.findOne({
      where: { experience: { id: experienceId }, deletedAt: null },
      relations: ['experience'],
    });

    if (!qrCode) {
      return null;
    }

    return this.toResponseDto(qrCode, qrCode.experience?.id || experienceId);
  }

  async remove(id: string): Promise<void> {
    const qrCode = await this.qrCodeRepository.findOne({
      where: { id, deletedAt: null },
    });

    if (!qrCode) {
      throw new NotFoundException('Código QR no encontrado');
    }

    // Eliminar de Cloudinary
    try {
      await this.cloudinaryService.deleteFile(qrCode.publicId);
    } catch {
      // Si falla la eliminación en Cloudinary, continuamos igual
    }

    await this.qrCodeRepository.softRemove(qrCode);
  }

  private toResponseDto(qrCode: QrCode, experienceId?: string): QrCodeResponseDto {
    return {
      id: qrCode.id,
      experienceId: experienceId || qrCode.experience?.id || '',
      imageUrl: qrCode.imageUrl,
      publicId: qrCode.publicId,
      createdAt: qrCode.createdAt,
    };
  }
}
