import { FileItem } from "src/app/files/models/file.model";

export enum ContentType {
  LETTER = 'letter',
  VIDEO = 'video',
  RECOGNITION = 'recognition',
  TIME_CAPSULE = 'time_capsule',
}

export interface Content {
  id: string;
  name: string;
  type: ContentType;
  experienceId: string;
  order: number;
  message?: Message | null;
  files?: FileItem[];
  challenge?: any | null;
  task?: any | null;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface Message {
  id: string;
  title?: string;
  text: string;
  contentId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateContentDto {
  name: string;
  type: ContentType;
  experienceId: string;
  order?: number;
}

export interface UpdateContentDto {
  name?: string;
  type?: ContentType;
  order?: number;
}

export interface ReorderContentDto {
  items: { id: string; order: number }[];
}
