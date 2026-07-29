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
        <div class="experience-status" [class]="'status-' + exp.status">
          {{ getStatusLabel(exp.status) }}
        </div>
        <h3 class="experience-name">{{ exp.name }}</h3>
        <p *ngIf="exp.description" class="experience-desc">{{ exp.description }}</p>
        <div class="experience-meta">
          <span>👤 {{ exp.sender?.name || 'Sin remitente' }}</span>
          <span>💌 {{ exp.experienceRecipients?.[0]?.recipient?.name || 'Sin destinatario' }}</span>
        </div>
        <div *ngIf="exp.eventDate" class="experience-date">
          📅 {{ exp.eventDate | date:'dd/MM/yyyy' }}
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
  styles: [`
    .page-header { margin-bottom: 2rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
    .page-header h1 { font-size: 1.875rem; font-weight: 700; color: var(--color-text); }
    .subtitle { color: var(--color-text-muted); width: 100%; }
    .btn { padding: 0.75rem 1.5rem; border-radius: var(--radius-md); font-weight: 600; cursor: pointer; border: none; font-size: 1rem; text-decoration: none; display: inline-block; }
    .btn-primary { background: var(--color-primary); color: white; }
    .btn-success { background: var(--color-success); color: white; }
    .btn-danger { background: var(--color-error); color: white; }
    .btn-secondary { background: var(--color-background); color: var(--color-text); border: 1px solid var(--color-border); }
    .btn-preview { background: #e0e7ff !important; color: #3730a3 !important; }
    .btn-sm { padding: 0.5rem 1rem; font-size: 0.875rem; }
    .loading { text-align: center; padding: 3rem; color: var(--color-text-muted); }
    .alert { padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1rem; }
    .alert-error { background: #fef2f2; color: var(--color-error); border: 1px solid #fecaca; }
    .empty-state { text-align: center; padding: 4rem 2rem; background: white; border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); }
    .empty-icon { font-size: 4rem; margin-bottom: 1rem; }
    .empty-state h3 { font-size: 1.25rem; color: var(--color-text); margin-bottom: 0.5rem; }
    .empty-state p { color: var(--color-text-muted); margin-bottom: 1.5rem; }
    .experiences-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
    
    .experience-status { position: absolute; top: 1rem; right: 1rem; padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; }
    .status-draft { background: #fef3c7; color: #92400e; }
    .status-ready { background: #dbeafe; color: #1e40af; }
    .status-open { background: #d1fae5; color: #065f46; }
    .status-finished { background: #e5e7eb; color: #374151; }
    .experience-name { font-size: 1.25rem; font-weight: 700; color: var(--color-text); margin-bottom: 0.5rem; padding-right: 5rem; }
    .experience-desc { color: var(--color-text-muted); font-size: 0.875rem; margin-bottom: 1rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .experience-meta { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.875rem; color: var(--color-text-muted); margin-bottom: 0.5rem; }
    .experience-date { font-size: 0.875rem; color: var(--color-text-muted); margin-bottom: 1rem; }
    .experience-actions { display: flex; gap: 0.5rem; }

    .experience-card{ background:white; border-radius:18px; padding:1.8rem; position:relative; overflow:hidden;}
    .experience-card{transition:transform .25s ease,box-shadow .25s ease;border:1px solid #ececec;}
    .experience-card:hover{transform:translateY(-5px); box-shadow:0 18px 35px rgba(0,0,0,.12);}
    .experience-footer{margin-top:20px;padding-top:18px; border-top:1px solid #ececec; display:flex; justify-content:space-between; align-items:center; gap:15px;}
    .btn-publish{background:#22c55e; color:white; border:none; border-radius:999px; padding:.55rem 1.1rem; font-weight:600; cursor:pointer; transition:.25s;}
    .btn-publish:hover{transform:translateY(-2px); filter:brightness(1.05);}
    .action-icons{display:flex; gap:10px;}
    .icon-btn{ width:40px; height:40px; border-radius:50%; border:none; background:#f5f5f5; display:flex; align-items:center; justify-content:center;
        cursor:pointer; text-decoration:none; font-size:18px; transition:.25s; color:#444;}
    .icon-btn:hover{ background:#6366f1; color:white; transform:scale(1.12);}
    .icon-btn.danger:hover{ background:#ef4444;}
    @media(max-width:640px){
      .experience-footer{flex-direction:column; align-items:stretch;}
      .action-icons{justify-content:center;}
      .btn-publish{ width:100%;}
    }

  `]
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
