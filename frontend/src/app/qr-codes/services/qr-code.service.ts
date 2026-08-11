import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface QrCode {
  id: string;
  experienceId: string;
  imageUrl: string;
  publicId: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class QrCodeService {
  private readonly apiUrl = `${environment.apiUrl}/experiences`;

  currentQr = signal<QrCode | null>(null);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private readonly http: HttpClient) {}

  generateQr(experienceId: string): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.post<{ success: boolean; data: QrCode }>(`${this.apiUrl}/${experienceId}/qr`, {}).subscribe({
      next: (response) => {
        this.currentQr.set(response.data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al generar el código QR');
        this.loading.set(false);
      },
    });
  }

  getQr(experienceId: string): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<{ success: boolean; data: QrCode | null }>(`${this.apiUrl}/${experienceId}/qr`).subscribe({
      next: (response) => {
        this.currentQr.set(response.data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al obtener el código QR');
        this.loading.set(false);
      },
    });
  }

  deleteQr(qrCodeId: string): void {
    this.http.delete(`${environment.apiUrl}/qr-codes/${qrCodeId}`).subscribe({
      next: () => {
        this.currentQr.set(null);
      },
      error: (err) => {
        console.error('Error al eliminar QR:', err);
      },
    });
  }

  downloadQr(imageUrl: string, fileName: string): void {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = fileName;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
