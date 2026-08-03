import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Message,
  CreateMessageDto,
  UpdateMessageDto,
} from '../models/message.model';

interface ApiResponse<T> {
  data: T;
  success?: boolean;
  message?: string;
  timestamp?: string;
}

@Injectable({ providedIn: 'root' })
export class MessageService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  readonly messages = signal<Message[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  loadMessagesByContentId(contentId: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.http
      .get<ApiResponse<Message[]>>(`${this.apiUrl}/messages?contentId=${contentId}`)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          this.messages.set(res.data || []);
        },
        error: (err) => {
          this.error.set(err.error?.message || 'Error al cargar mensajes');
          this.messages.set([]);
        },
      });
  }

  createMessage(dto: CreateMessageDto): Promise<Message> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<Message>>(`${this.apiUrl}/messages`, dto).subscribe({
        next: (res) => {
          this.messages.update((list) => [...list, res.data]);
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al crear mensaje'),
      });
    });
  }

  updateMessage(id: string, dto: UpdateMessageDto): Promise<Message> {
    return new Promise((resolve, reject) => {
      this.http.put<ApiResponse<Message>>(`${this.apiUrl}/messages/${id}`, dto).subscribe({
        next: (res) => {
          this.messages.update((list) =>
            list.map((m) => (m.id === id ? res.data : m))
          );
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al actualizar mensaje'),
      });
    });
  }

  deleteMessage(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.delete<void>(`${this.apiUrl}/messages/${id}`).subscribe({
        next: () => {
          this.messages.update((list) => list.filter((m) => m.id !== id));
          resolve();
        },
        error: (err) => reject(err.error?.message || 'Error al eliminar mensaje'),
      });
    });
  }

  findByContentId(contentId: string): Message | undefined {
    return this.messages().find((m) => m.contentId === contentId);
  }
}
