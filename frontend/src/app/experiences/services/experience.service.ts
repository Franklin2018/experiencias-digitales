import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable, tap } from 'rxjs';

export interface ExperienceRecipient {
  id: string;
  experienceId: string;
  recipientId: string;
  recipient?: {
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
  };
}


export interface Experience {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  eventDate: string | null;
  status: 'draft' | 'ready' | 'open' | 'finished';

  sender?: {
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
  };

  experienceRecipients?: ExperienceRecipient[];
    /** Agregado para la vista por slug (el backend carga contents en findBySlug) */
  contents?: any[];

  /** QR code generado para esta experiencia */
  qrCode?: { id: string; imageUrl: string; publicId: string } | null;

  createdAt: string;
  updatedAt: string;
}

export interface CreateExperienceRequest {
  name: string;
  slug?: string;
  description?: string;
  eventDate?: string;
  senderId: string;
  recipientId: string;
}

@Injectable({
  providedIn: 'root',
})
export class ExperienceService {
  private readonly apiUrl = `${environment.apiUrl}/experiences`;

  experiences = signal<Experience[]>([]);
  currentExperience = signal<Experience | null>(null);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private readonly http: HttpClient) {}

  loadExperiences(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<{ data: Experience[] }>(this.apiUrl).subscribe({
      next: (response) => {
        this.experiences.set(response.data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al cargar experiencias');
        this.loading.set(false);
      },
    });
  }
  createExperience(
    experience: CreateExperienceRequest,): Observable<{ data: Experience }> {
    this.loading.set(true);
    this.error.set(null);
  
    return this.http
      .post<{ data: Experience }>(this.apiUrl, experience)
      .pipe(
        tap({
          next: (response) => {
            this.currentExperience.set(response.data);
            this.loading.set(false);
          },
          error: (err) => {
            this.error.set(err.error?.message || 'Error al crear la experiencia'
            );
            this.loading.set(false);
          },
        })
      );
  }

  getExperience(id: string): Observable<{ success: boolean; data: Experience }> {
  this.loading.set(true);
  this.error.set(null);

  return this.http
    .get<{ success: boolean; data: Experience }>(`${this.apiUrl}/${id}`)
    .pipe(
      tap({
        next: (response) => {
          this.currentExperience.set(response.data);
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set(err.error?.message || 'Error al cargar la experiencia'
          );
          this.loading.set(false);
        },
      }),
    );
  }

 /** 🆕 NUEVO: Obtener experiencia por slug (vista pública/preview) */
  getBySlug(slug: string): Observable<{ data: Experience }> {
    this.loading.set(true);
    this.error.set(null);

    return this.http.get<{ data: Experience }>(`${this.apiUrl}/by-slug/${slug}`).pipe(
      tap({
        next: (response) => {
          this.currentExperience.set(response.data);
          this.loading.set(false);
        },
        error: (err) => {
          this.error.set(err.error?.message || 'Experiencia no encontrada');
          this.loading.set(false);
        },
      })
    );
  }

  updateExperience(
   id: string,
   experience: Partial<CreateExperienceRequest>,) : 
   Observable<{ success: boolean; data: Experience }> {
   this.loading.set(true);
   this.error.set(null);

   return this.http
     .put<{ success: boolean; data: Experience }>(
       `${this.apiUrl}/${id}`,
       experience,
     )
     .pipe(
       tap({
         next: (response) => {
           this.currentExperience.set(response.data);
           this.loading.set(false);
         },
         error: (err) => {
           this.error.set(err.error?.message || 'Error al actualizar experiencia',
           );
           this.loading.set(false);
         },
       }),
     );
  } 

  publishExperience(id: string): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.post<{ data: Experience }>(`${this.apiUrl}/${id}/publish`, {}).subscribe({
      next: (response) => {
        this.currentExperience.set(response.data);
        this.loadExperiences();
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al publicar experiencia');
        this.loading.set(false);
      },
    });
  }

  deleteExperience(id: string): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.loadExperiences();
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al eliminar experiencia');
        this.loading.set(false);
      },
    });
  }
}
