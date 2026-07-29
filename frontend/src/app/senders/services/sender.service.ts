import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface Sender {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  whatsappNumber: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSenderRequest {
  name: string;
  email?: string;
  phone?: string;
  whatsappNumber?: string;
}

@Injectable({
  providedIn: 'root',
})
export class SenderService {
  private readonly apiUrl = `${environment.apiUrl}/senders`;

  // Signals de estado
  senders = signal<Sender[]>([]);
  currentSender = signal<Sender | null>(null);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private readonly http: HttpClient) {}

  loadSenders(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<{ data: Sender[] }>(this.apiUrl).subscribe({
      next: (response) => {
        this.senders.set(response.data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al cargar remitentes');
        this.loading.set(false);
      },
    });
  }

  createSender(sender: CreateSenderRequest): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.post<{ data: Sender }>(this.apiUrl, sender).subscribe({
      next: (response) => {
        this.currentSender.set(response.data);
        this.loadSenders();
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al crear remitente');
        this.loading.set(false);
      },
    });
  }

  updateSender(id: string, sender: Partial<CreateSenderRequest>): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.put<{ data: Sender }>(`${this.apiUrl}/${id}`, sender).subscribe({
      next: (response) => {
        this.currentSender.set(response.data);
        this.loadSenders();
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al actualizar remitente');
        this.loading.set(false);
      },
    });
  }

  deleteSender(id: string): void {
  this.loading.set(true);
  this.error.set(null);

  this.http.delete(`${this.apiUrl}/${id}`).subscribe({
    next: () => {
      // Si el remitente eliminado era el seleccionado, lo limpiamos
      this.currentSender.set(null);

      // Recargamos la lista
      this.loadSenders();

      this.loading.set(false);
    },
    error: (err) => {
      this.error.set(err.error?.message || 'Error al eliminar remitente');
      this.loading.set(false);
    },
  });
}
}
