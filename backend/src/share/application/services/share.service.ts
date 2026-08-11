import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { createCanvas } from '@napi-rs/canvas';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { CloudinaryService } from '../../../files/infrastructure/services/cloudinary.service';
import { ShareMetadataDto } from '../dto/share-metadata.dto';

@Injectable()
export class ShareService {
  constructor(
    @InjectRepository(Experience)
    private readonly experienceRepository: Repository<Experience>,
    private readonly cloudinaryService: CloudinaryService,
    private readonly configService: ConfigService,
  ) {}

  async getMetadata(slug: string): Promise<ShareMetadataDto> {
    const experience = await this.findExperience(slug);
    const recipientName = this.getRecipientName(experience);
    const shareUrl = this.getShareUrl(slug);

    // Generar imagen OG si no existe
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

  async getShareHtml(slug: string): Promise<string> {
    const metadata = await this.getMetadata(slug);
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
    <a href="${frontendUrl}/experiences/${slug}">Ver experiencia</a>
  </div>
  <script>
    setTimeout(() => {
      window.location.href = '${frontendUrl}/experiences/${slug}';
    }, 3000);
  </script>
</body>
</html>`;
  }

  private async findExperience(slug: string): Promise<Experience> {
    const experience = await this.experienceRepository.findOne({
      where: { slug, deletedAt: null },
      relations: ['experienceRecipients', 'experienceRecipients.recipient', 'sender'],
    });

    if (!experience) {
      throw new NotFoundException('Experiencia no encontrada');
    }

    return experience;
  }

  private getRecipientName(experience: Experience): string {
    const recipient = experience.experienceRecipients?.[0]?.recipient;
    return recipient?.name || 'ti';
  }

  private getShareUrl(slug: string): string {
   // const backendUrl = this.configService.get<string>('BACKEND_URL') || 'http://localhost:3000';
   const backendUrl = this.configService.get<string>('BACKEND_URL') || 'http://192.168.0.18:3000';
    return `${backendUrl}/share/${slug}`;
  }

  private async generateOgImage(
    experience: Experience,
    recipientName: string,
  ): Promise<string> {
    const canvas = createCanvas(1200, 630);
    const ctx = canvas.getContext('2d');

    // Fondo degradado
    const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
    gradient.addColorStop(0, '#6366f1');
    gradient.addColorStop(0.5, '#7c3aed');
    gradient.addColorStop(1, '#a855f7');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 630);

    // Círculos decorativos
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.arc(900, 150, 200, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(200, 500, 150, 0, Math.PI * 2);
    ctx.fill();

    // Título
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = 'bold 56px sans-serif';
    const title = this.truncateText(ctx, experience.name, 1000);
    ctx.fillText(title, 600, 260);

    // Subtítulo
    ctx.font = '32px sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillText(`Una experiencia digital especial para ${recipientName}`, 600, 340);

    // Línea decorativa
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(450, 380);
    ctx.lineTo(750, 380);
    ctx.stroke();

    // Branding
    ctx.font = '24px sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.fillText('Experiencias Digitales', 600, 440);

    // Buffer
    const buffer = canvas.toBuffer('image/png');

    // Subir a Cloudinary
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
