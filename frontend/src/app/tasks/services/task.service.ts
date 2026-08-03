import { Injectable, signal } from '@angular/core';
import { Task, TaskStatus, CreateTaskDto, UpdateTaskDto } from '../models/task.model';

const STORAGE_KEY = 'tasks_mock';

function generateId(): string {
  return 'task-' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

function now(): string {
  return new Date().toISOString();
}

function readStorage(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeStorage(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  readonly tasks = signal<Task[]>(readStorage());
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  private save(): void {
    writeStorage(this.tasks());
  }

  loadTasksByContentId(contentId: string): void {
    this.loading.set(true);
    this.error.set(null);
    try {
      const all = readStorage();
      const filtered = all.filter((t) => t.contentId === contentId);
      this.tasks.set(filtered);
    } catch (err: any) {
      this.error.set(err.message || 'Error al cargar retos');
      this.tasks.set([]);
    } finally {
      this.loading.set(false);
    }
  }

  createTask(dto: CreateTaskDto): Promise<Task> {
    return new Promise((resolve, reject) => {
      try {
        const all = readStorage();
        const task: Task = {
          id: generateId(),
          context: dto.context,
          status: TaskStatus.PENDING,
          contentId: dto.contentId,
          createdAt: now(),
          updatedAt: now(),
        };
        all.push(task);
        writeStorage(all);
        this.tasks.update((list) => [...list, task]);
        resolve(task);
      } catch (err: any) {
        reject(err.message || 'Error al crear reto');
      }
    });
  }

  updateTask(id: string, dto: UpdateTaskDto): Promise<Task> {
    return new Promise((resolve, reject) => {
      try {
        const all = readStorage();
        const index = all.findIndex((t) => t.id === id);
        if (index === -1) {
          reject('Reto no encontrado');
          return;
        }
        all[index] = {
          ...all[index],
          ...dto,
          updatedAt: now(),
        };
        writeStorage(all);
        this.tasks.update((list) =>
          list.map((t) => (t.id === id ? all[index] : t))
        );
        resolve(all[index]);
      } catch (err: any) {
        reject(err.message || 'Error al actualizar reto');
      }
    });
  }

  deleteTask(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        const all = readStorage().filter((t) => t.id !== id);
        writeStorage(all);
        this.tasks.update((list) => list.filter((t) => t.id !== id));
        resolve();
      } catch (err: any) {
        reject(err.message || 'Error al eliminar reto');
      }
    });
  }

  findByContentId(contentId: string): Task | undefined {
    return this.tasks().find((t) => t.contentId === contentId);
  }

  findByContentIdFromStorage(contentId: string): Task | undefined {
    return readStorage().find((t) => t.contentId === contentId);
  }
}
