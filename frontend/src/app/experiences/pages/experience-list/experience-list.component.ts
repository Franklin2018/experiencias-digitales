import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExperienceService } from '../../services/experience.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { QrCodeModalComponent } from '../../../qr-codes/components/qr-code-modal/qr-code-modal.component';
import { QrCodeService } from '../../../qr-codes/services/qr-code.service';
import { SkeletonCardComponent } from '../../../shared/components/skeleton-card/skeleton-card.component';
import { ToastComponent } from '@shared/components/toast/toast.component';
import { ToastService } from '@shared/services/toast.service';

@Component({
  selector: 'app-experience-list',
  standalone: true,
  imports: [CommonModule, 
            RouterLink, 
            ConfirmDialogComponent, 
            QrCodeModalComponent, 
            SkeletonCardComponent,
            ToastComponent
          ],
  template: `
    <div class="page-header">
      <div>
        <h1>🎁 Mis Experiencias</h1>
        <p class="subtitle">Gestiona tus experiencias digitales</p>
      </div>
      <a routerLink="/panel/experiences/new" class="btn btn-primary">+ Nueva Experiencia</a>
    </div>

    <!-- 🆕 SKELETON LOADING -->
    <div *ngIf="loading()" class="experiences-grid">
      <app-skeleton-card *ngFor="let i of [1,2,3]" />
    </div>

    <div *ngIf="error()" class="alert alert-error">{{ error() }}</div>

    <div *ngIf="!loading() && experiences().length === 0" class="empty-state">
      <div class="empty-icon">🎁</div>
      <h3>No tienes experiencias aún</h3>
      <p>Crea tu primera experiencia digital para alguien especial</p>
      <a routerLink="/panel/experiences/new" class="btn btn-primary">Crear Experiencia</a>
    </div>

    <div class="experiences-grid" *ngIf="!loading()">
      <div *ngFor="let exp of experiences()" class="experience-card">
        <div class="status-line" [class]="'line-' + exp.status"></div>

        <div class="card-header">
          <div class="card-title">
            <h3>{{ exp.name }}</h3>
            <p *ngIf="exp.description">{{ exp.description }}</p>
          </div>
          <div class="card-header-actions">
            <div class="experience-status" [class]="'status-' + exp.status">
              ● {{ getStatusLabel(exp.status) }}
            </div>
            <div class="dropdown-wrapper">
              <button
                class="icon-btn menu-btn"
                [class.active]="activeDropdown() === exp.id"
                (click)="toggleDropdown(exp.id); $event.stopPropagation()"
                title="Más opciones">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="5" r="1.5" fill="currentColor" stroke="none"></circle>
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"></circle>
                  <circle cx="12" cy="19" r="1.5" fill="currentColor" stroke="none"></circle>
                </svg>
              </button>
              <div class="dropdown-menu" *ngIf="activeDropdown() === exp.id" (click)="$event.stopPropagation()">
                <ng-container *ngIf="!experienceQrCodes()[exp.id]">
                  <button class="dropdown-item" (click)="openQrModal(exp.id, exp.slug, 'generate')">
                    <span>📱</span> Generar QR
                  </button>
                </ng-container>
                <ng-container *ngIf="experienceQrCodes()[exp.id]">
                  <button class="dropdown-item" (click)="openQrModal(exp.id, exp.slug, 'view')">
                    <span>👁</span> Ver código QR
                  </button>
                  <button class="dropdown-item" (click)="downloadQr(experienceQrCodes()[exp.id])">
                    <span>⬇</span> Descargar QR
                  </button>
                  <button class="dropdown-item" (click)="copyPublicUrl(exp.slug)">
                    <span>🔗</span> Copiar enlace
                  </button>
                </ng-container>
              </div>
            </div>
          </div>
        </div>

        <div class="card-info">
          <div class="info-item">
            <div class="info-label">👤 Remitente</div>
            <div class="info-value">{{ exp.sender?.name || 'Sin remitente' }}</div>
          </div>
          <div class="info-item">
            <div class="info-label">💌 Destinatario</div>
            <div class="info-value">{{ exp.experienceRecipients?.[0]?.recipient?.name || 'Sin destinatario' }}</div>
          </div>
          <div class="info-item" *ngIf="exp.eventDate">
            <div class="info-label">📅 Fecha</div>
            <div class="info-value">{{ exp.eventDate | date:'dd MMM yyyy' }}</div>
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

    <app-qr-code-modal
      [isOpen]="qrModalOpen()"
      [experienceId]="qrModalExperienceId()"
      [slug]="qrModalSlug()"
      [mode]="qrModalMode()"
      [title]="qrModalTitle()"
      (close)="closeQrModal()">
    </app-qr-code-modal>
  `,
  styleUrl: './experience-list.component.css'
})
export class ExperienceListComponent implements OnInit {
  private readonly experienceService = inject(ExperienceService);
  private readonly qrCodeService = inject(QrCodeService);
  private readonly toastService = inject(ToastService);

  showDeleteDialog = false;
  experienceToDelete: string | null = null;
  experienceNameToDelete = '';

  showPublishDialog = false;
  experienceToPublish: string | null = null;
  experienceNameToPublish = '';

  activeDropdown = signal<string | null>(null);
  qrModalOpen = signal(false);
  qrModalExperienceId = signal('');
  qrModalSlug = signal('');
  qrModalMode = signal<'generate' | 'view'>('view');
  qrModalTitle = signal('Código QR');

  /* 🆕 NUEVO: mapa de QR codes por experiencia */
  experienceQrCodes = signal<Record<string, any>>({});

  experiences = this.experienceService.experiences;
  loading = this.experienceService.loading;
  error = this.experienceService.error;

  ngOnInit(): void {
    this.experienceService.loadExperiences();
    document.addEventListener('click', () => this.activeDropdown.set(null));
  }

  toggleDropdown(id: string): void {
    const isOpening = this.activeDropdown() !== id;
    this.activeDropdown.set(isOpening ? id : null);

    if (isOpening && !this.experienceQrCodes()[id]) {
      this.qrCodeService.getQr(id);
      setTimeout(() => {
        const qr = this.qrCodeService.currentQr();
        if (qr && qr.experienceId === id) {
          this.experienceQrCodes.update(m => ({ ...m, [id]: qr }));
        }
      }, 600);
    }
  }

  openQrModal(experienceId: string, slug: string, mode: 'generate' | 'view'): void {
    this.activeDropdown.set(null);
    this.qrModalExperienceId.set(experienceId);
    this.qrModalSlug.set(slug);
    this.qrModalMode.set(mode);
    this.qrModalTitle.set(mode === 'generate' ? 'Generar código QR' : 'Código QR');
    this.qrModalOpen.set(true);

    if (mode === 'view') {
      this.qrCodeService.getQr(experienceId);
    }

    if (mode === 'generate') {
      setTimeout(() => {
        const qr = this.qrCodeService.currentQr();
        if (qr && qr.experienceId === experienceId) {
          this.experienceQrCodes.update(m => ({ ...m, [experienceId]: qr }));
        }
      }, 2000);
    }
  }

  closeQrModal(): void {
    this.qrModalOpen.set(false);
    this.qrCodeService.currentQr.set(null);
    this.qrCodeService.error.set(null);
  }

  downloadQr(qrCode: any): void {
    this.activeDropdown.set(null);
    if (qrCode?.imageUrl) {
      this.qrCodeService.downloadQr(qrCode.imageUrl, `qr-${qrCode.experienceId}.png`);
    }
  }

  copyPublicUrl(slug: string): void {
  this.activeDropdown.set(null);
  const url = `${window.location.origin}/x/${slug}`;
  navigator.clipboard.writeText(url).then(() => {
    this.toastService.show('Enlace copiado al portapapeles', 'success');
  }).catch(() => {
    this.toastService.show('No se pudo copiar el enlace', 'error');
  });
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
