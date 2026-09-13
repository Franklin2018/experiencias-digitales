import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ExperienceService } from '../../services/experience.service';
import { RecipientService } from '../../../recipients/services/recipient.service';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-experience-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page-header">
      <h1>{{ isEdit ? '✏️ Editar Experiencia' : '+ Nueva Experiencia' }}</h1>
      <p class="subtitle">{{ isEdit ? 'Modifica los detalles de tu experiencia' : 'Crea una nueva experiencia digital' }}</p>
    </div>

    <div class="card">
      <div *ngIf="error()" class="alert alert-error">
        {{ error() }}
      </div>

      <form (ngSubmit)="onSubmit()" class="form">
        <div class="form-group">
          <label for="name">Nombre de la experiencia *</label>
          <input
            id="name"
            type="text"
            [(ngModel)]="formData.name"
            name="name"
            required
            placeholder="Ej: Nuestro Aniversario 2026"
            class="form-control"
          />
        </div>

        <div class="form-group">
          <label for="slug">Slug (URL pública)</label>
          <div class="slug-input">
            <span class="slug-prefix">{{ baseUrl }}/x/</span>
            <input
              id="slug"
              type="text"
              [(ngModel)]="formData.slug"
              name="slug"
              placeholder="mi-experiencia"
              class="form-control slug-field"
              [disabled]="isEdit"
            />
          </div>
          <small class="form-text">Se genera automáticamente si lo dejas vacío</small>
        </div>

        <div class="form-group">
          <label for="description">Descripción</label>
          <textarea
            id="description"
            [(ngModel)]="formData.description"
            name="description"
            rows="3"
            placeholder="Describe el propósito de esta experiencia..."
            class="form-control"
          ></textarea>
        </div>

        <div class="form-group">
          <label for="eventDate">Fecha del evento</label>
          <input
            id="eventDate"
            type="date"
            [(ngModel)]="formData.eventDate"
            name="eventDate"
            [min]="minDate"
            class="form-control"
          />
          <small class="form-text">La fecha debe ser hoy o una fecha futura</small>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Remitente</label>
            <input
              type="text"
              class="form-control"
              [value]="currentSender()?.name"
              disabled
            />
            <small class="form-text">{{ currentSender()?.email }}</small>
          </div>

          <div class="form-group">
            <label for="recipientId">Destinatario *</label>
            <select
              id="recipientId"
              [(ngModel)]="formData.recipientId"
              name="recipientId"
              required
              class="form-control"
            >
              <option value="">Selecciona un destinatario</option>
              <option *ngFor="let recipient of recipients()" [value]="recipient.id">
                {{ recipient.name }}
              </option>
            </select>
            <small class="form-text">
              <a routerLink="/panel/recipient">+ Crear nuevo destinatario</a>
            </small>
          </div>
        </div>

        <div class="form-actions">
          <button type="button" (click)="goBack()" class="btn btn-secondary">Cancelar</button>
          <button type="submit" [disabled]="loading() || !formData.name || !formData.senderId || !formData.recipientId" class="btn btn-primary">
            <span *ngIf="loading()">Guardando...</span>
            <span *ngIf="!loading()">{{ isEdit ? '💾 Guardar Cambios' : '✨ Crear Experiencia' }}</span>
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 2rem; }
    .page-header h1 { font-size: 1.875rem; font-weight: 700; color: var(--color-text); margin-bottom: 0.5rem; }
    .subtitle { color: var(--color-text-muted); }
    .card { background: white; border-radius: var(--radius-lg); padding: 2rem; box-shadow: var(--shadow-sm); max-width: 800px; }
    .form { display: flex; flex-direction: column; gap: 1.25rem; }
    .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
    .form-group label { font-weight: 600; color: var(--color-text); font-size: 0.875rem; }
    .form-control { padding: 0.75rem 1rem; border: 1.5px solid var(--color-border); border-radius: var(--radius-md); font-size: 1rem; transition: border-color 0.2s; }
    .form-control:focus { outline: none; border-color: var(--color-primary); }
    .form-control:disabled { background: #f1f5f9; cursor: not-allowed; }
    textarea.form-control { resize: vertical; min-height: 100px; }
    .form-text { color: var(--color-text-muted); font-size: 0.8rem; }
    .form-text a { color: var(--color-primary); text-decoration: none; }
    .form-text a:hover { text-decoration: underline; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    @media (max-width: 640px) { 
      .form-row { grid-template-columns: 1fr; }
      .card {
        padding: 1.25rem;
      }
    }
    .slug-input {
      display: flex;
      align-items: center;
      border: 1.5px solid var(--color-border);
      border-radius: var(--radius-md);
      overflow: hidden;
      min-width: 0;
    }
    .slug-input:focus-within { border-color: var(--color-primary); }
    .slug-prefix {
      padding: 0.75rem 1rem;
      background: #f1f5f9;
      color: var(--color-text-muted);
      font-size: 0.875rem;
      border-right: 1px solid var(--color-border);
      white-space: nowrap;
      flex-shrink: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .slug-field {
      border: none;
      border-radius: 0;
      flex: 1;
      min-width: 0;
    }
    .slug-field:focus { outline: none; }
    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 1rem;
      flex-wrap: wrap;
    }
    .btn { padding: 0.75rem 1.5rem; border-radius: var(--radius-md); font-weight: 600; cursor: pointer; border: none; font-size: 1rem; transition: all 0.2s; }
    .btn-primary { background: var(--color-primary); color: white; }
    .btn-primary:hover { background: var(--color-primary-dark); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-secondary { background: var(--color-background); color: var(--color-text); border: 1px solid var(--color-border); }
    .alert { padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1rem; }
    .alert-error { background: #fef2f2; color: var(--color-error); border: 1px solid #fecaca; }
  `]
})
export class ExperienceFormComponent implements OnInit {
  private readonly experienceService = inject(ExperienceService);
  private readonly recipientService = inject(RecipientService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  recipients = this.recipientService.recipients;
  loading = this.experienceService.loading;
  error = this.experienceService.error;
  currentSender = this.authService.currentSender;

  isEdit = false;
  experienceId = '';
  baseUrl = window.location.origin;
  minDate = this.getTodayString();

  formData = {
    name: '',
    slug: '',
    description: '',
    eventDate: '',
    senderId: '',
    recipientId: '',
  };

  ngOnInit(): void {
    this.recipientService.loadRecipients();

    // Prellenar remitente con el sender autenticado
    const sender = this.authService.currentSender();
    if (sender) {
      this.formData.senderId = sender.id;
    }

    this.experienceId = this.route.snapshot.paramMap.get('id') || '';
    this.isEdit = !!this.experienceId && this.experienceId !== 'new';

    if (this.isEdit) {
      this.loadExperience();
    }
  }

  private getTodayString(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private loadExperience(): void {
    this.experienceService.getExperience(this.experienceId).subscribe({
      next: (response) => {
        const experience = response.data;

        this.formData = {
          name: experience.name,
          slug: experience.slug,
          description: experience.description ?? '',
          eventDate: experience.eventDate ?? '',
          senderId: experience.sender?.id ?? '',
          recipientId:
            experience.experienceRecipients?.[0]?.recipientId ?? '',
        };
      },
    });
  }

  onSubmit(): void {
    if (!this.formData.name.trim() || !this.formData.senderId || !this.formData.recipientId) return;

    if (this.isEdit) {
      const updateData = {
          name: this.formData.name,
          description: this.formData.description || undefined,
          eventDate: this.formData.eventDate || undefined,
          senderId: this.formData.senderId,
          recipientId: this.formData.recipientId,
        };
        this.experienceService
          .updateExperience(this.experienceId, updateData)
          .subscribe({
            next: () => {
              this.experienceService.loadExperiences();
              this.router.navigate(['/panel/experiences']);
            },
            error: () => {
              // El ExperienceService ya actualizó el signal error()
            },
          });
      } else {
        const createData = {
            name: this.formData.name,
            slug: this.formData.slug || undefined,
            description: this.formData.description || undefined,
            eventDate: this.formData.eventDate || undefined,
            senderId: this.formData.senderId,
            recipientId: this.formData.recipientId,
          };
          this.experienceService.createExperience(createData).subscribe({
      next: () => {
        this.router.navigate(['/panel/experiences']);
      },
      error: () => {
        // El ExperienceService ya actualizó el signal error().
        // No hacemos nada más; simplemente evitamos que Angular
        // lo reporte como un error no manejado.
      },
    });
    }
  }

  goBack(): void {
    this.router.navigate(['/panel/experiences']);
  }
}
