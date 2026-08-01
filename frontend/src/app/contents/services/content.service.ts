import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Content,
  CreateContentDto,
  UpdateContentDto,
  ReorderContentDto,
} from '../models/content.model';

interface ApiResponse<T> {
  data: T;
  success?: boolean;
  message?: string;
  timestamp?: string;
}
//nuevo
export interface ReorderItem {
  id: string;
  order: number;
}

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  readonly contents = signal<Content[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  loadContents(experienceId: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.http
      .get<ApiResponse<Content[]>>(`${this.apiUrl}/contents?experienceId=${experienceId}`)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          this.contents.set((res.data || []).sort((a, b) => a.order - b.order));
        },
        error: (err) => {
          this.error.set(err.error?.message || 'Error al cargar contenidos');
          this.contents.set([]);
        },
      });
  }

  createContent(dto: CreateContentDto): Promise<Content> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<Content>>(`${this.apiUrl}/contents`, dto).subscribe({
        next: (res) => {
          this.contents.update((list) => [...list, res.data]);
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al crear contenido'),
      });
    });
  }

  updateContent(id: string, dto: UpdateContentDto): Promise<Content> {
    return new Promise((resolve, reject) => {
      this.http.put<ApiResponse<Content>>(`${this.apiUrl}/contents/${id}`, dto).subscribe({
        next: (res) => {
          this.contents.update((list) =>
            list.map((c) => (c.id === id ? res.data : c))
          );
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al actualizar contenido'),
      });
    });
  }

  deleteContent(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.delete<void>(`${this.apiUrl}/contents/${id}`).subscribe({
        next: () => {
          this.contents.update((list) => list.filter((c) => c.id !== id));
          resolve();
        },
        error: (err) => reject(err.error?.message || 'Error al eliminar contenido'),
      });
    });
  }

  // reorderContents(dto: ReorderContentDto): Promise<void> {
  //   return new Promise((resolve, reject) => {
  //     this.http.patch<ApiResponse<boolean>>(`${this.apiUrl}/contents/reorder`, dto).subscribe({
  //       next: () => {
  //         this.contents.update((list) => {
  //           const map = new Map(dto.items.map((i) => [i.id, i.order]));
  //           return list
  //             .map((c) => ({ ...c, order: map.get(c.id) ?? c.order }))
  //             .sort((a, b) => a.order - b.order);
  //         });
  //         resolve();
  //       },
  //       error: (err) => reject(err.error?.message || 'Error al reordenar contenidos'),
  //     });
  //   });
  // }

  //nuevo
   reorderContents(items: ReorderItem[]): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.patch<ApiResponse<boolean>>(`${this.apiUrl}/contents/reorder`, items).subscribe({
        next: () => {
          this.contents.update((list) => {
            const map = new Map(items.map((i) => [i.id, i.order]));
            return list
              .map((c) => ({ ...c, order: map.get(c.id) ?? c.order }))
              .sort((a, b) => a.order - b.order);
          });
          resolve();
        },
        error: (err) => reject(err.error?.message || 'Error al reordenar contenidos'),
      });
    });
  }


  getContentById(id: string): Content | undefined {
    return this.contents().find((c) => c.id === id);
  }
}
