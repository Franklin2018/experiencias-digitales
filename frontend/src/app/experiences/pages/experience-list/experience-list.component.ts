import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExperienceService } from '../../services/experience.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';


@Component({
  selector: 'app-experience-list',
  standalone: true,
  imports: [CommonModule, RouterLink,   ConfirmDialogComponent],
  template: `
    <div class="page-header">
      <h1>🎁 Mis Experiencias</h1>
      <p class="subtitle">Gestiona tus experiencias digitales</p>
      <a routerLink="/panel/experiences/new" class="btn btn-primary">+ Nueva Experiencia</a>
    </div>

    <div *ngIf="loading()" class="loading">Cargando experiencias...</div>
    <div *ngIf="error()" class="alert alert-error">{{ error() }}</div>

    <div *ngIf="!loading() && experiences().length === 0" class="empty-state">
      <div class="empty-icon">🎁</div>
      <h3>No tienes experiencias aún</h3>
      <p>Crea tu primera experiencia digital para alguien especial</p>
      <a routerLink="/panel/experiences/new" class="btn btn-primary">Crear Experiencia</a>
    </div>

    <div class="experiences-grid">
     <div *ngFor="let exp of experiences()" class="experience-card">

  <div class="status-line" [class]="'line-' + exp.status"></div>

  <div class="card-header">

      <div class="card-title">

          <h3>{{ exp.name }}</h3>

          <p *ngIf="exp.description">
              {{ exp.description }}
          </p>

      </div>

      <div class="experience-status"
           [class]="'status-' + exp.status">

          ● {{ getStatusLabel(exp.status) }}

      </div>

  </div>

  <div class="card-info">

      <div class="info-item">

          <div class="info-label">
              👤 Remitente
          </div>

          <div class="info-value">
              {{ exp.sender?.name || 'Sin remitente' }}
          </div>

      </div>

      <div class="info-item">

          <div class="info-label">
              💌 Destinatario
          </div>

          <div class="info-value">
              {{ exp.experienceRecipients?.[0]?.recipient?.name || 'Sin destinatario' }}
          </div>

      </div>

      <div
          class="info-item"
          *ngIf="exp.eventDate">

          <div class="info-label">

              📅 Fecha

          </div>

          <div class="info-value">

              {{ exp.eventDate | date:'dd MMM yyyy' }}

          </div>

      </div>

  </div>

          <div class="experience-footer">
          <button
            *ngIf="exp.status === 'draft'"
            (click)="confirmPublish(exp.id, exp.name)"
            class="btn btn-sm btn-success">
            Publicar
          </button>

          <div class="action-icons">
            <a
              [routerLink]="['/panel/experiences', exp.id, 'contents']"
              class="icon-btn admin"
              title="Administrar contenidos">
              ⚙️
            </a>
            <a
              [routerLink]="['/x', exp.slug]"
              class="icon-btn"
              title="Vista previa">
              👁
            </a>
            <a
              [routerLink]="['/panel/experiences', exp.id]"
              class="icon-btn"
              title="Editar">
              ✏
            </a> 
            <button
              class="icon-btn danger"
              title="Eliminar"
              (click)="confirmDelete(exp.id, exp.name)">
              🗑
            </button>
          </div>

        </div>

</div>
    </div>
    <app-confirm-dialog
      [visible]="showDeleteDialog"
      title="Eliminar experiencia"
      [message]="'¿Deseas eliminar la experiencia ' + experienceNameToDelete + '?'"
      confirmText="Eliminar"
      cancelText="Cancelar"
      (confirm)="deleteConfirmed()"
      (cancel)="cancelDelete()">
    </app-confirm-dialog>

    <app-confirm-dialog
        [visible]="showPublishDialog"
        title="Publicar experiencia"
        [message]="'¿Deseas publicar la experiencia ' + experienceNameToPublish + '?'"
        description="Una vez publicada no podrás modificar el slug de la experiencia."
        confirmText="Publicar"
        cancelText="Cancelar"
        (confirm)="publishConfirmed()"
        (cancel)="cancelPublish()">
    </app-confirm-dialog>
  `,
   styleUrl: './experience-list.component.css'
})
export class ExperienceListComponent implements OnInit {
  private readonly experienceService = inject(ExperienceService);

  showDeleteDialog = false;
  experienceToDelete: string | null = null;
  experienceNameToDelete = '';

  showPublishDialog = false;
  experienceToPublish: string | null = null;
  experienceNameToPublish = '';

  experiences = this.experienceService.experiences;
  loading = this.experienceService.loading;
  error = this.experienceService.error;

  ngOnInit(): void {
    this.experienceService.loadExperiences();
  }

    confirmPublish(id: string, name: string): void {
    this.experienceToPublish = id;
    this.experienceNameToPublish = name;
    this.showPublishDialog = true;
  }
  publishConfirmed(): void {
    if (!this.experienceToPublish) return;

    this.experienceService.publishExperience(this.experienceToPublish);

    this.cancelPublish();
  }

  cancelPublish(): void {
    this.showPublishDialog = false;
    this.experienceToPublish = null;
    this.experienceNameToPublish = '';
  }
  confirmDelete(id: string, name: string): void {
    this.experienceToDelete = id;
    this.experienceNameToDelete = name;
    this.showDeleteDialog = true;
  }

  
  
  deleteConfirmed(): void {
    if (!this.experienceToDelete) return;
  
    this.experienceService.deleteExperience(this.experienceToDelete);
  
    this.cancelDelete();
  }
  
  cancelDelete(): void {
    this.showDeleteDialog = false;
    this.experienceToDelete = null;
    this.experienceNameToDelete = '';
  }
  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      draft: 'Borrador',
      ready: 'Lista',
      open: 'Abierta',
      finished: 'Finalizada',
    };
    return labels[status] || status;
  }
}
