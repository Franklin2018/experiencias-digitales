import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import {
  FileItem,
  FileType,
  FILE_VALIDATION_RULES,
  FileTypeCategory,
  getFileCategory,
  mapCategoryToFileType,
  formatBytes,
} from '../models/file.model';

interface ApiResponse<T> {
  data: T;
  success?: boolean;
  message?: string;
  timestamp?: string;
}

export interface FileUploadQueueItem {
  file: File;
  progress: number;
  status: 'pending' | 'uploading' | 'done' | 'error';
  error?: string;
  result?: FileItem;
}
//nuevo
export interface ReorderFileItem {
  id: string;
  order: number;
}


@Injectable({ providedIn: 'root' })
export class FileService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  readonly files = signal<FileItem[]>([]);
  readonly uploading = signal(false);
  readonly uploadQueue = signal<FileUploadQueueItem[]>([]);
  readonly error = signal<string | null>(null);

  loadFiles(contentId: string): void {
    this.error.set(null);
    this.http
      .get<ApiResponse<FileItem[]>>(`${this.apiUrl}/files?contentId=${contentId}`)
      .subscribe({
        next: (res) => {
          this.files.set((res.data || []).sort((a, b) => a.order - b.order));
        },
        error: (err) => {
          this.error.set(err.error?.message || 'Error al cargar archivos');
        },
      });
  }

  validateFile(file: File, currentFiles: FileItem[]): { valid: boolean; error?: string; category?: FileTypeCategory } {
    const category = getFileCategory(file.type);
    if (!category) {
      return { valid: false, error: 'Tipo de archivo no permitido.' };
    }

    const rule = FILE_VALIDATION_RULES.find((r) => r.category === category)!;
    const currentCount = currentFiles.filter(
      (f) => f.type === mapCategoryToFileType(category)
    ).length;

    if (currentCount >= rule.maxCount) {
      return {
        valid: false,
        error: `Límite de ${rule.label} alcanzado (máx. ${rule.maxCount}).`,
      };
    }

    if (file.size > rule.maxSizeBytes) {
      return {
        valid: false,
        error: `Tamaño máximo para ${rule.label}: ${formatBytes(rule.maxSizeBytes)}.`,
      };
    }

    return { valid: true, category };
  }

  addToQueue(file: File): FileUploadQueueItem {
    const item: FileUploadQueueItem = { file, progress: 0, status: 'pending' };
    this.uploadQueue.update((q) => [...q, item]);
    return item;
  }

  removeFromQueue(index: number): void {
    this.uploadQueue.update((q) => q.filter((_, i) => i !== index));
  }

  clearQueue(): void {
    this.uploadQueue.set([]);
  }

  uploadFile(file: File, contentId: string): Promise<FileItem> {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('contentId', contentId);

      this.http
        .post<ApiResponse<FileItem>>(`${this.apiUrl}/files/upload`, formData)
        .subscribe({
          next: (res) => {
            this.files.update((list) => [...list, res.data]);
            resolve(res.data);
          },
          error: (err) => {
            reject(err.error?.message || 'Error al subir archivo');
          },
        });
    });
  }

  uploadQueueFiles(contentId: string): Promise<void> {
    const queue = this.uploadQueue();
    if (queue.length === 0) return Promise.resolve();

    this.uploading.set(true);
    const promises = queue.map(async (item, index) => {
      this.uploadQueue.update((q) => {
        const copy = [...q];
        copy[index] = { ...copy[index], status: 'uploading' };
        return copy;
      });

      try {
        const result = await this.uploadFile(item.file, contentId);
        this.uploadQueue.update((q) => {
          const copy = [...q];
          copy[index] = { ...copy[index], status: 'done', result };
          return copy;
        });
      } catch (err: any) {
        this.uploadQueue.update((q) => {
          const copy = [...q];
          copy[index] = { ...copy[index], status: 'error', error: err };
          return copy;
        });
      }
    });

    return Promise.all(promises).then(() => {
      this.uploading.set(false);
      this.uploadQueue.set([]);
    });
  }

  deleteFile(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.delete<void>(`${this.apiUrl}/files/${id}`).subscribe({
        next: () => {
          this.files.update((list) => list.filter((f) => f.id !== id));
          resolve();
        },
        error: (err) => reject(err.error?.message || 'Error al eliminar archivo'),
      });
    });
  }

  // reorderFiles(dto: { items: { id: string; order: number }[] }): Promise<void> {
  //   return new Promise((resolve, reject) => {
  //     this.http.patch<ApiResponse<boolean>>(`${this.apiUrl}/files/reorder`, dto).subscribe({
  //       next: () => {
  //         this.files.update((list) => {
  //           const map = new Map(dto.items.map((i) => [i.id, i.order]));
  //           return list
  //             .map((f) => ({ ...f, order: map.get(f.id) ?? f.order }))
  //             .sort((a, b) => a.order - b.order);
  //         });
  //         resolve();
  //       },
  //       error: (err) => reject(err.error?.message || 'Error al reordenar archivos'),
  //     });
  //   });
  // }

  //nuevo
  reorderFiles(items: ReorderFileItem[]): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.patch<ApiResponse<boolean>>(`${this.apiUrl}/files/reorder`, items).subscribe({
        next: () => {
          this.files.update((list) => {
            const map = new Map(items.map((i) => [i.id, i.order]));
            return list
              .map((f) => ({ ...f, order: map.get(f.id) ?? f.order }))
              .sort((a, b) => a.order - b.order);
          });
          resolve();
        },
        error: (err) => reject(err.error?.message || 'Error al reordenar archivos'),
      });
    });
  }
  
  getCountsByCategory(files: FileItem[]): Record<FileTypeCategory, number> {
    const counts = { image: 0, video: 0, audio: 0, document: 0 };
    for (const f of files) {
      const cat = Object.keys(counts).find(
        (k) => mapCategoryToFileType(k as FileTypeCategory) === f.type
      ) as FileTypeCategory | undefined;
      if (cat) counts[cat]++;
    }
    return counts;
  }
}
