import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

interface ApiResponse<T> {
  data: T;
  success?: boolean;
  message?: string;
  timestamp?: string;
}

@Injectable({ providedIn: 'root' })
export class PublicAccessService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  getPublicExperience(slug: string): Promise<any> {
    return new Promise((resolve, reject) => {
      this.http.get<ApiResponse<any>>(`${this.apiUrl}/public/experiences/${slug}`).subscribe({
        next: (res) => resolve(res.data),
        error: (err) => reject(err.error?.message || 'Error al cargar experiencia'),
      });
    });
  }

  acceptTask(id: string): Promise<any> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<any>>(`${this.apiUrl}/public/tasks/${id}/accept`, {}).subscribe({
        next: (res) => resolve(res.data),
        error: (err) => reject(err.error?.message || 'Error al aceptar reto'),
      });
    });
  }

  resolveChallenge(challengeId: string, answers: { questionId: string; optionId: string }[]): Promise<any> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<any>>(`${this.apiUrl}/public/challenges/${challengeId}/resolve`, { answers }).subscribe({
        next: (res) => resolve(res.data),
        error: (err) => reject(err.error?.message || 'Error al resolver desafío'),
      });
    });
  }

  completeExperience(slug: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<any>>(`${this.apiUrl}/public/experiences/${slug}/complete`, {}).subscribe({
        next: () => resolve(),
        error: (err) => reject(err.error?.message || 'Error al completar experiencia'),
      });
    });
  }
}
