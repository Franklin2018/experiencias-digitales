import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { File, FileType } from '../../domain/entities/file.entity';
import { Content } from '../../../contents/domain/entities/content.entity';
import { Experience } from '../../../experiences/domain/entities/experience.entity';
import { CloudinaryService } from '../../infrastructure/services/cloudinary.service';

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'audio/mpeg',
  'audio/wav',
  'application/pdf',
];

const FILE_TYPE_LIMITS: Record<FileType, number> = {
  [FileType.IMAGE]: 20,
  [FileType.VIDEO]: 5,
  [FileType.AUDIO]: 5,
  [FileType.DOCUMENT]: 5,
};

const FILE_SIZE_LIMITS: Record<FileType, number> = {
  [FileType.IMAGE]: 10 * 1024 * 1024,
  [FileType.VIDEO]: 100 * 1024 * 1024,
  [FileType.AUDIO]: 20 * 1024 * 1024,
  [FileType.DOCUMENT]: 10 * 1024 * 1024,
};

@Injectable()
export class FileService {
  constructor(
    @InjectRepository(File)
    private readonly fileRepository: Repository<File>,
    @InjectRepository(Content)
    private readonly contentRepository: Repository<Content>,
    @InjectRepository(Experience)
    private readonly experienceRepository: Repository<Experience>,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  // ============================================================
  // HELPERS DE OWNERSHIP
  // ============================================================
  private async verifyContentOwnership(
    contentId: string,
    senderId: string,
  ): Promise<Content> {
    const content = await this.contentRepository.findOne({
      where: { id: contentId, deletedAt: null },
      relations: ['experience'],
    });

    if (!content) {
      throw new NotFoundException('Contenido no encontrado');
    }

    if (!content.experience || content.experience.senderId !== senderId) {
      throw new ForbiddenException('No tienes permiso para este contenido');
    }

    return content;
  }

  private async verifyFileOwnership(
    fileId: string,
    senderId: string,
  ): Promise<File> {
    const file = await this.fileRepository.findOne({
      where: { id: fileId, deletedAt: null },
      relations: ['content', 'content.experience'],
    });

    if (!file) {
      throw new NotFoundException('Archivo no encontrado');
    }

    if (!file.content?.experience || file.content.experience.senderId !== senderId) {
      throw new ForbiddenException('No tienes permiso para este archivo');
    }

    return file;
  }

  // ============================================================
  // CRUD
  // ============================================================
  async upload(
    file: Express.Multer.File,
    contentId: string,
    senderId: string,
  ): Promise<File> {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      throw new BadRequestException(`Tipo de archivo no permitido: ${file.mimetype}`);
    }

    const fileType = this.mapMimeTypeToFileType(file.mimetype);
    const sizeLimit = FILE_SIZE_LIMITS[fileType];

    if (file.size > sizeLimit) {
      throw new BadRequestException(
        `El archivo excede el límite de ${sizeLimit / (1024 * 1024)}MB para archivos de tipo ${fileType}`,
      );
    }

    await this.verifyContentOwnership(contentId, senderId);
    await this.validateTypeLimit(contentId, fileType);

    const uploadResult = await this.cloudinaryService.uploadFile(file);

    const fileEntity = this.fileRepository.create({
      originalName: file.originalname,
      physicalName: uploadResult.public_id,
      type: fileType,
      format: this.getExtension(file.originalname),
      size: file.size,
      url: uploadResult.secure_url,
      order: 0,
      contentId,
      content: { id: contentId } as Content,
    });

    return this.fileRepository.save(fileEntity);
  }

  async findAll(contentId: string, senderId: string): Promise<File[]> {
    await this.verifyContentOwnership(contentId, senderId);

    return this.fileRepository.find({
      where: { contentId, deletedAt: null },
      order: { order: 'ASC' },
    });
  }

  async findOne(id: string, senderId: string): Promise<File> {
    return this.verifyFileOwnership(id, senderId);
  }

  async remove(id: string, senderId: string): Promise<void> {
    const file = await this.verifyFileOwnership(id, senderId);

    try {
      await this.cloudinaryService.deleteFile(file.physicalName);
    } catch (err) {
      console.warn('No se pudo eliminar de Cloudinar');
    }

    await this.fileRepository.softDelete(id);
  }

  async reorder(
    items: { id: string; order: number }[],
    senderId: string,
  ): Promise<void> {
    for (const item of items) {
      await this.verifyFileOwnership(item.id, senderId);
      await this.fileRepository.update(item.id, { order: item.order });
    }
  }

  private mapMimeTypeToFileType(mimeType: string): FileType {
    if (mimeType.startsWith('image/')) return FileType.IMAGE;
    if (mimeType.startsWith('video/')) return FileType.VIDEO;
    if (mimeType.startsWith('audio/')) return FileType.AUDIO;
    if (mimeType === 'application/pdf') return FileType.DOCUMENT;
    throw new BadRequestException(`Tipo MIME no mapeable: ${mimeType}`);
  }

  private getExtension(filename: string): string {
    return filename.split('.').pop()?.toLowerCase() || '';
  }

  private async validateTypeLimit(contentId: string, fileType: FileType): Promise<void> {
    const count = await this.fileRepository.count({
      where: {
        contentId,
        type: fileType,
        deletedAt: null,
      },
    });

    const limit = FILE_TYPE_LIMITS[fileType];
    if (count >= limit) {
      throw new BadRequestException(
        `Límite alcanzado: máximo ${limit} archivos de tipo ${fileType} por contenido`,
      );
    }
  }
}
