export interface SharedPublication {
  id: string;
  shareSlug: string;
  experienceId: string;
  experience?: {
    id: string;
    name: string;
    slug: string;
    sender?: {
      id: string;
      name: string;
      email: string | null;
    } | null;
  } | null;
  isActive: boolean;
  authorizedContents: SharedContent[];
  createdAt: string;
  updatedAt: string;
}

export interface SharedContent {
  id: string;
  name: string;
  type: 'letter' | 'video' | 'recognition' | 'time_capsule';
  order: number;
  message?: { id: string; text?: string } | null;
  files?: SharedFile[];
}

export interface SharedFile {
  id: string;
  originalName: string;
  type: 'image' | 'video' | 'audio' | 'document';
  format: string;
  url: string;
  size: number;
}