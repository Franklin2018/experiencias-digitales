export enum FileType {
  IMAGE = 'image',
  VIDEO = 'video',
  AUDIO = 'audio',
  DOCUMENT = 'document',
}

export interface FileItem {
  id: string;
  originalName: string;
  physicalName: string;
  type: FileType;
  format: string;
  size: number;
  url: string;
  order: number;
  contentId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFileDto {
  originalName: string;
  physicalName: string;
  type: FileType;
  format: string;
  size: number;
  url: string;
  contentId: string;
  order?: number;
}

export interface ReorderFileDto {
  items: { id: string; order: number }[];
}

export type FileTypeCategory = 'image' | 'video' | 'audio' | 'document';

export interface FileValidationRule {
  category: FileTypeCategory;
  extensions: string[];
  mimeTypes: string[];
  maxCount: number;
  maxSizeBytes: number;
  label: string;
}

export const FILE_VALIDATION_RULES: FileValidationRule[] = [
  {
    category: 'image',
    extensions: ['jpg', 'jpeg', 'png', 'webp'],
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    maxCount: 20,
    maxSizeBytes: 10 * 1024 * 1024,
    label: 'Imágenes',
  },
  {
    category: 'video',
    extensions: ['mp4', 'webm', 'mov'],
    mimeTypes: ['video/mp4', 'video/webm', 'video/quicktime'],
    maxCount: 5,
    maxSizeBytes: 100 * 1024 * 1024,
    label: 'Videos',
  },
  {
    category: 'audio',
    extensions: ['mp3', 'wav'],
    mimeTypes: ['audio/mpeg', 'audio/wav'],
    maxCount: 5,
    maxSizeBytes: 20 * 1024 * 1024,
    label: 'Audio',
  },
  {
    category: 'document',
    extensions: ['pdf'],
    mimeTypes: ['application/pdf'],
    maxCount: 5,
    maxSizeBytes: 10 * 1024 * 1024,
    label: 'Documentos PDF',
  },
];

export function getFileCategory(mimeType: string): FileTypeCategory | null {
  for (const rule of FILE_VALIDATION_RULES) {
    if (rule.mimeTypes.includes(mimeType)) return rule.category;
  }
  return null;
}

export function mapCategoryToFileType(category: FileTypeCategory): FileType {
  const map: Record<FileTypeCategory, FileType> = {
    image: FileType.IMAGE,
    video: FileType.VIDEO,
    audio: FileType.AUDIO,
    document: FileType.DOCUMENT,
  };
  return map[category];
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function getFileEmoji(type: FileType): string {
  switch (type) {
    case FileType.IMAGE: return '🖼️';
    case FileType.VIDEO: return '🎬';
    case FileType.AUDIO: return '🎵';
    case FileType.DOCUMENT: return '📄';
    default: return '📎';
  }
}
