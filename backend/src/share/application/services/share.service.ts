import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { randomBytes } from 'crypto';
import { createCanvas } from '@napi-rs/canvas';
import { SharedPublication } from '../../domain/entities/shared-publication.entity';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { Content } from '../../../contents/domain/entities/content.entity';
import { CloudinaryService } from '../../../files/infrastructure/services/cloudinary.service';
import { ShareMetadataDto } from '../dto/share-metadata.dto';
import { SelectContentsDto } from '../dto/select-contents.dto';
import { SharedPublicationResponseDto } from '../dto/shared-publication-response.dto';

@Injectable()
export class ShareService {
  constructor(
    @InjectRepository(SharedPublication)
    private readonly sharedPublicationRepository: Repository<SharedPublication>,
    @InjectRepository(Experience)
    private readonly experienceRepository: Repository<Experience>,
    @InjectRepository(Content)
    private readonly contentRepository: Repository<Content>,
    private readonly cloudinaryService: CloudinaryService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Crea o actualiza una publicación compartida para una experiencia.
   * Valida que los contenidos pertenezcan a la experiencia y no estén eliminados.
   */
  async createOrUpdateSharedPublication(
    experienceId: string,
    dto: SelectContentsDto,
  ): Promise<SharedPublicationResponseDto> {
    const experience = await this.experienceRepository.findOne({
      where: { id: experienceId, deletedAt: null },
      relations: ['experienceRecipients', 'experienceRecipients.recipient', 'sender'],
    });

    if (!experience) {
      throw new NotFoundException('Experiencia no encontrada');
    }

    const contents = await this.contentRepository.find({
      where: {
        id: In(dto.contentIds),
        experience: { id: experienceId },
        deletedAt: null,
      },
      relations: ['files', 'message', 'challenge', 'task'],
    });

    if (contents.length !== dto.contentIds.length) {
      throw new BadRequestException(
        'Algunos contenidos no existen, fueron eliminados o no pertenecen a esta experiencia',
      );
    }

    let publication = await this.sharedPublicationRepository.findOne({
      where: { experienceId, deletedAt: null },
      relations: ['authorizedContents'],
    });

    if (!publication) {
      publication = this.sharedPublicationRepository.create({
        experienceId,
        experience,
        shareSlug: this.generateShareSlug(),
        authorizedContents: contents,
        isActive: true,
      });
    } else {
      publication.authorizedContents = contents;
      publication.isActive = true;
      publication.updatedAt = new Date();
    }

    const saved = await this.sharedPublicationRepository.save(publication);
    return this.mapToResponseDto(saved);
  }

  /**
   * Obtiene una publicación compartida pública por su shareSlug.
   * Incluye solo contenidos autorizados que no estén eliminados.
   * Aislamiento de privacidad implementado en el backend.
   */
  async getPublicSharedPublication(shareSlug: string): Promise<SharedPublicationResponseDto> {
    const publication = await this.sharedPublicationRepository
      .createQueryBuilder('sp')
      .leftJoinAndSelect('sp.experience', 'experience')
      .leftJoinAndSelect('experience.sender', 'sender')
      .leftJoinAndSelect('sp.authorizedContents', 'content')
      .leftJoinAndSelect('content.files', 'file')
      .leftJoinAndSelect('content.message', 'message')
      .where('sp.shareSlug = :shareSlug', { shareSlug })
      .andWhere('sp.deletedAt IS NULL')
      .andWhere('sp.isActive = true')
      .andWhere('experience.deletedAt IS NULL')
      .andWhere('content.deletedAt IS NULL')
      .andWhere('(file.deletedAt IS NULL OR file.id IS NULL)')
      .orderBy('content.order', 'ASC')
      .addOrderBy('file.order', 'ASC')
      .getOne();

    if (!publication) {
      throw new NotFoundException('Publicación compartida no encontrada o inactiva');
    }

    return this.mapToResponseDto(publication);
  }

    async getMetadata(shareSlug: string): Promise<ShareMetadataDto> {
    const publication = await this.sharedPublicationRepository
      .createQueryBuilder('sp')
      .leftJoinAndSelect('sp.experience', 'experience')
      .leftJoinAndSelect('experience.experienceRecipients', 'experienceRecipients')
      .leftJoinAndSelect('experienceRecipients.recipient', 'recipient')
      .leftJoinAndSelect('sp.authorizedContents', 'content')
      .leftJoinAndSelect('content.files', 'file')
      .leftJoinAndSelect('content.message', 'message')
      .leftJoinAndSelect('content.challenge', 'challenge')
      .leftJoinAndSelect('content.task', 'task')
      .where('sp.shareSlug = :shareSlug', { shareSlug })
      .andWhere('sp.deletedAt IS NULL')
      .andWhere('sp.isActive = true')
      .andWhere('experience.deletedAt IS NULL')
      .andWhere('content.deletedAt IS NULL')
      .andWhere('(file.deletedAt IS NULL OR file.id IS NULL)')
      .orderBy('content.order', 'ASC')
      .addOrderBy('file.order', 'ASC')
      .getOne();

    if (!publication) {
      throw new NotFoundException('Publicación compartida no encontrada o inactiva');
    }

    const experience = publication.experience;
    const recipientName = this.getRecipientName(experience);
    const shareUrl = this.getShareUrl(shareSlug);

    let imageUrl = experience.ogImageUrl;
    if (!imageUrl) {
      imageUrl = await this.generateOgImage(experience, recipientName);
      experience.ogImageUrl = imageUrl;
      await this.experienceRepository.save(experience);
    }

    return {
      title: experience.name,
      description: `Descubre una experiencia digital única creada especialmente para ${recipientName}.`,
      imageUrl,
      shareUrl,
      recipientName,
    };
  }

  async getShareHtml(shareSlug: string): Promise<string> {
    const metadata = await this.getMetadata(shareSlug);
    const frontendUrl = this.configService.get<string>('FRONTEND_URL') || 'http://localhost:4200';

    return `<!DOCTYPE html>
            <html lang="es">
            <head>
              <meta charset="utf-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>${metadata.title} | Experiencias Digitales</title>
              <meta name="description" content="${metadata.description}">
              <meta property="og:title" content="${metadata.title}">
              <meta property="og:description" content="${metadata.description}">
              <meta property="og:image" content="${metadata.imageUrl}">
              <meta property="og:url" content="${metadata.shareUrl}">
              <meta property="og:type" content="website">
              <meta name="twitter:card" content="summary_large_image">
              <meta name="twitter:title" content="${metadata.title}">
              <meta name="twitter:description" content="${metadata.description}">
              <meta name="twitter:image" content="${metadata.imageUrl}">
              <style>
                body { font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
                .card { background: white; padding: 2rem; border-radius: 18px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); text-align: center; max-width: 400px; }
                h1 { color: #6366f1; font-size: 1.5rem; margin-bottom: 0.5rem; }
                p { color: #64748b; margin-bottom: 1.5rem; }
                a { display: inline-block; background: #6366f1; color: white; padding: 0.75rem 1.5rem; border-radius: 12px; text-decoration: none; font-weight: 500; }
                a:hover { background: #4f46e5; }
              </style>
            </head>
            <body>
              <div class="card">
                <h1>${metadata.title}</h1>
                <p>${metadata.description}</p>
                <a href="${frontendUrl}/share/${shareSlug}">Ver experiencia</a>
              </div>
              <script>
                setTimeout(() => {
                  window.location.href = '${frontendUrl}/share/${shareSlug}';
                }, 3000);
              </script>
            </body>
            </html>`;
  }

  private generateShareSlug(): string {
    return `shr-${randomBytes(6).toString('hex')}`;
  }

  private getShareUrl(shareSlug: string): string {
    const backendUrl = this.configService.get<string>('BACKEND_URL') || 'http://192.168.0.18:3000';
    return `${backendUrl}/share/${shareSlug}`;
  }

  private getRecipientName(experience: Experience): string {
    const recipient = experience.experienceRecipients?.[0]?.recipient;
    return recipient?.name || 'ti';
  }

  private mapToResponseDto(publication: SharedPublication): SharedPublicationResponseDto {
    const exp = publication.experience;
    return {
      id: publication.id,
      shareSlug: publication.shareSlug,
      experienceId: publication.experienceId,
      experience: {
        id: exp.id,
        name: exp.name,
        slug: exp.slug,
        description: exp.description ?? null,
        eventDate: exp.eventDate ?? null,
        status: exp.status,
        ogImageUrl: exp.ogImageUrl ?? null,
      },
      isActive: publication.isActive,
      authorizedContents: (publication.authorizedContents || []).map((content) => ({
        id: content.id,
        type: content.type,
        order: content.order,
      })),
      createdAt: publication.createdAt,
      updatedAt: publication.updatedAt,
    };
  }

  private async generateOgImage(
    experience: Experience,
    recipientName: string,
  ): Promise<string> {
    const canvas = createCanvas(1200, 630);
    const ctx = canvas.getContext('2d');

    const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
    gradient.addColorStop(0, '#6366f1');
    gradient.addColorStop(0.5, '#7c3aed');
    gradient.addColorStop(1, '#a855f7');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 630);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.arc(900, 150, 200, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(200, 500, 150, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 56px sans-serif';
    const title = this.truncateText(ctx, experience.name, 1000);
    ctx.fillText(title, 600, 260);

    ctx.font = '32px sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillText(`Una experiencia digital especial para ${recipientName}`, 600, 340);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(450, 380);
    ctx.lineTo(750, 380);
    ctx.stroke();

    ctx.font = '24px sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.fillText('Experiencias Digitales', 600, 440);

    const buffer = canvas.toBuffer('image/png');

    const fakeFile = {
      buffer,
      originalname: `og-${experience.slug}.png`,
      mimetype: 'image/png',
      size: buffer.length,
      fieldname: 'file',
      encoding: '7bit',
      stream: undefined,
      destination: '',
      filename: '',
      path: '',
    } as Express.Multer.File;

    const result = await this.cloudinaryService.uploadFile(
      fakeFile,
      'experiencias_digitales/og_images',
    );

    return result.secure_url;
  }

  private truncateText(ctx: any, text: string, maxWidth: number): string {
    let width = ctx.measureText(text).width;
    if (width <= maxWidth) return text;

    let truncated = text;
    while (width > maxWidth && truncated.length > 0) {
      truncated = truncated.slice(0, -1);
      width = ctx.measureText(truncated + '...').width;
    }
    return truncated + '...';
  }
}
