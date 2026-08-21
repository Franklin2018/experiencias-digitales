import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface Recipient {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  birthday: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRecipientRequest {
  name: string;
  email?: string;
  phone?: string;
  birthday?: string;
}

@Injectable({
  providedIn: 'root',
})
export class RecipientService {
  private readonly apiUrl = `${environment.apiUrl}/recipients`;

  recipients = signal<Recipient[]>([]);
  currentRecipient = signal<Recipient | null>(null);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private readonly http: HttpClient) {}

  /**
   * Limpia todo el estado del servicio.
   * Invocar durante el flujo de logout para evitar fugas de datos entre sesiones.
   */
  clearState(): void {
    this.recipients.set([]);
    this.currentRecipient.set(null);
    this.loading.set(false);
    this.error.set(null);
  }

  loadRecipients(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<{ data: Recipient[] }>(this.apiUrl).subscribe({
      next: (response) => {
        this.recipients.set(response.data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al cargar destinatarios');
        this.loading.set(false);
      },
    });
  }

  createRecipient(recipient: CreateRecipientRequest): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.post<{ data: Recipient }>(this.apiUrl, recipient).subscribe({
      next: (response) => {
        this.currentRecipient.set(response.data);
        this.loadRecipients();
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al crear destinatario');
        this.loading.set(false);
      },
    });
  }

  updateRecipient(id: string, recipient: Partial<CreateRecipientRequest>): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.put<{ data: Recipient }>(`${this.apiUrl}/${id}`, recipient).subscribe({
      next: (response) => {
        this.currentRecipient.set(response.data);
        this.loadRecipients();
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al actualizar destinatario');
        this.loading.set(false);
      },
    });
  }
  deleteRecipient(id: string): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.currentRecipient.set(null);
        this.loadRecipients();
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al eliminar destinatario');
        this.loading.set(false);
      },
    });
  }
}
