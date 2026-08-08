import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Task, TaskStatus, CreateTaskDto, UpdateTaskDto } from '../models/task.model';

interface ApiResponse<T> {
  data: T;
  success?: boolean;
  message?: string;
  timestamp?: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  readonly tasks = signal<Task[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  loadTasksByContentId(contentId: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.http
      .get<ApiResponse<Task[]>>(`${this.apiUrl}/tasks?contentId=${contentId}`)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => this.tasks.set(res.data || []),
        error: (err) => {
          this.error.set(err.error?.message || 'Error al cargar retos');
          this.tasks.set([]);
        },
      });
  }

  createTask(dto: CreateTaskDto): Promise<Task> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<Task>>(`${this.apiUrl}/tasks`, dto).subscribe({
        next: (res) => {
          this.tasks.update((list) => [...list, res.data]);
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al crear reto'),
      });
    });
  }

  updateTask(id: string, dto: UpdateTaskDto): Promise<Task> {
    return new Promise((resolve, reject) => {
      this.http.put<ApiResponse<Task>>(`${this.apiUrl}/tasks/${id}`, dto).subscribe({
        next: (res) => {
          this.tasks.update((list) =>
            list.map((t) => (t.id === id ? res.data : t))
          );
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al actualizar reto'),
      });
    });
  }

  deleteTask(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.delete<void>(`${this.apiUrl}/tasks/${id}`).subscribe({
        next: () => {
          this.tasks.update((list) => list.filter((t) => t.id !== id));
          resolve();
        },
        error: (err) => reject(err.error?.message || 'Error al eliminar reto'),
      });
    });
  }

  findByContentId(contentId: string): Task | undefined {
    return this.tasks().find((t) => t.contentId === contentId);
  }

  acceptTask(id: string): Promise<Task> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<Task>>(`${this.apiUrl}/tasks/${id}/accept`, {}).subscribe({
        next: (res) => resolve(res.data),
        error: (err) => reject(err.error?.message || 'Error al aceptar reto'),
      });
    });
  }

  cancelTask(id: string): Promise<Task> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<Task>>(`${this.apiUrl}/tasks/${id}/cancel`, {}).subscribe({
        next: (res) => resolve(res.data),
        error: (err) => reject(err.error?.message || 'Error al cancelar reto'),
      });
    });
  }
}
