import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { ContentService } from '../../services/content.service';
import { FileService } from '../../../files/services/file.service';
import { TaskService } from '../../../tasks/services/task.service';
import { ContentFormComponent } from '../../components/content-form/content-form.component';
import { ContentItemComponent } from '../../components/content-item/content-item.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { Content } from '../../models/content.model';

interface ApiResponse<T> {
  data: T;
  success?: boolean;
  message?: string;
  timestamp?: string;
}

@Component({
  selector: 'app-content-manager',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    ContentFormComponent,
    ContentItemComponent,
    ConfirmDialogComponent,
  ],
  template: `
    <div class="page-header">
      <div class="header-left">
        <a routerLink="/panel/experiences" class="btn-back">← Volver</a>
        <h1>Administrar experiencia</h1>
        <p class="subtitle" *ngIf="experienceName()">
          {{ experienceName() }}
        </p>
        <p class="subtitle" *ngIf="!experienceName()">
          Organiza los contenidos de esta experiencia digital
        </p>
      </div>
    </div>

    <!-- Error de carga -->
    <div *ngIf="error()" class="alert alert-error">
      {{ error() }}
      <button class="btn-retry" (click)="reloadContents()">Reintentar</button>
    </div>

    <div class="manager-body">
      <!-- Formulario -->
      <div class="form-wrap" *ngIf="showForm()">
        <app-content-form
          [experienceId]="experienceId"
          (saved)="onContentSaved($event)"
          (cancelled)="closeForm()">
        </app-content-form>
      </div>

      <!-- Lista de contenidos -->
      <div class="contents-section">
        <div class="section-header">
          <div class="section-title">
            <h2>📦 Contenidos</h2>
            <span class="content-count" *ngIf="contents().length > 0">
              {{ contents().length }}
            </span>
            <span class="loading-text" *ngIf="loading()">Cargando...</span>
          </div>
          <button
            *ngIf="!showForm()"
            class="btn btn-primary btn-add"
            (click)="openForm()">
            + Agregar contenido
          </button>
        </div>

        <!-- Estado vacío -->
        <div *ngIf="contents().length === 0 && !loading() && !error()" class="empty-state">
          <div class="empty-icon">📭</div>
          <h3>Sin contenidos aún</h3>
          <p>Agrega tu primer contenido para comenzar a construir la experiencia.</p>
          <button class="btn btn-primary" (click)="openForm()">+ Agregar contenido</button>
        </div>

        <!-- Lista de contenidos -->
        <div class="contents-list" *ngIf="contents().length > 0">
          <app-content-item
            *ngFor="let content of contents(); let i = index"
            [content]="content"
            [order]="i"
            (delete)="confirmDeleteContent(content.id, content.name)"
            (moveUp)="moveContent(i, -1)"
            (moveDown)="moveContent(i, 1)"
            (filesChanged)="reloadContents()"
            (configureChallenge)="onConfigureChallenge(content.id)"
            (configureTask)="onConfigureTask(content.id)">
          </app-content-item>
        </div>
      </div>
    </div>

    <!-- Modal flotante para Reto -->
    <div class="modal-overlay" *ngIf="showTaskModal()" (click)="closeTaskModal()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>{{ taskToEdit() ? 'Editar reto' : 'Añadir reto' }}</h3>
          <button class="btn-close" (click)="closeTaskModal()">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label for="taskContext">Pregunta o contexto del reto</label>
            <textarea
              id="taskContext"
              [(ngModel)]="taskContext"
              placeholder="Escribe la pregunta o acción que debe aceptar el destinatario..."
              rows="4"
              maxlength="1000"
              class="form-textarea"></textarea>
            <div class="char-count">{{ taskContext.length }} / 1000</div>
          </div>
          <div class="form-error" *ngIf="taskError()">{{ taskError() }}</div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="closeTaskModal()">Cancelar</button>
          <button
            class="btn btn-primary"
            [disabled]="savingTask()"
            (click)="saveTask()">
            {{ savingTask() ? 'Guardando...' : 'Guardar reto' }}
          </button>
        </div>
      </div>
    </div>

    <app-confirm-dialog
      [visible]="showDeleteDialog"
      title="Eliminar contenido"
      [message]="'¿Deseas eliminar el contenido ' + contentNameToDelete + '?'"
      confirmText="Eliminar"
      cancelText="Cancelar"
      (confirm)="deleteContentConfirmed()"
      (cancel)="showDeleteDialog = false">
    </app-confirm-dialog>
  `,
  styleUrls: ['./content-manager.component.css']
})
export class ContentManagerComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly http = inject(HttpClient);
  private readonly contentService = inject(ContentService);
  private readonly taskService = inject(TaskService);

  experienceId = '';
  showForm = signal(false);
  showDeleteDialog = false;
  contentToDelete: string | null = null;
  contentNameToDelete = '';

  // Nombre de la experiencia
  experienceName = signal<string>('');

  // Modal de reto
  showTaskModal = signal(false);
  taskContentId = signal<string | null>(null);
  taskContext = '';
  taskToEdit = signal(false);
  savingTask = signal(false);
  taskError = signal<string | null>(null);

  contents = this.contentService.contents;
  loading = this.contentService.loading;
  error = this.contentService.error;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/panel/experiences']);
      return;
    }
    this.experienceId = id;
    this.loadExperienceName();
    this.reloadContents();
  }

  private loadExperienceName(): void {
    this.http.get<ApiResponse<any>>(`${environment.apiUrl}/experiences/${this.experienceId}`).subscribe({
      next: (res) => {
        this.experienceName.set(res.data?.name || '');
      },
      error: () => {
        this.experienceName.set('');
      }
    });
  }

  reloadContents(): void {
    this.contentService.loadContents(this.experienceId);
  }

  openForm(): void {
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
  }

  onContentSaved(content: Content): void {
    this.showForm.set(false);
    this.reloadContents();
  }

  moveContent(index: number, direction: number): void {
    const list = this.contents();
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= list.length) return;

    const reordered = [...list];
    const temp = reordered[index];
    reordered[index] = reordered[newIndex];
    reordered[newIndex] = temp;

    const items = reordered.map((c: Content, i: number) => ({ id: c.id, order: i }));

    this.contentService.reorderContents(items).catch((err) => {
      console.error(err);
      this.reloadContents();
    });
  }

  confirmDeleteContent(id: string, name: string): void {
    this.contentToDelete = id;
    this.contentNameToDelete = name;
    this.showDeleteDialog = true;
  }

  deleteContentConfirmed(): void {
    if (!this.contentToDelete) return;
    this.contentService.deleteContent(this.contentToDelete)
      .catch((err) => console.error(err))
      .finally(() => {
        this.showDeleteDialog = false;
        this.contentToDelete = null;
        this.contentNameToDelete = '';
      });
  }

  // ===================== CHALLENGE =====================

  onConfigureChallenge(contentId: string): void {
    this.router.navigate(['/panel/experiences', this.experienceId, 'contents', contentId, 'challenges']);
  }

  // ===================== TASK =====================

  onConfigureTask(contentId: string): void {
    this.taskContentId.set(contentId);
    this.taskError.set(null);
    this.savingTask.set(false);

    const existing = this.taskService.findByContentIdFromStorage(contentId);
    if (existing) {
      this.taskContext = existing.context;
      this.taskToEdit.set(true);
    } else {
      this.taskContext = '';
      this.taskToEdit.set(false);
    }
    this.showTaskModal.set(true);
  }

  closeTaskModal(): void {
    this.showTaskModal.set(false);
    this.taskContentId.set(null);
    this.taskContext = '';
    this.taskToEdit.set(false);
    this.taskError.set(null);
  }

  async saveTask(): Promise<void> {
    this.taskError.set(null);
    const contentId = this.taskContentId();
    if (!contentId) return;

    if (!this.taskContext.trim()) {
      this.taskError.set('El contexto del reto es obligatorio.');
      return;
    }

    this.savingTask.set(true);
    try {
      if (this.taskToEdit()) {
        const existing = this.taskService.findByContentIdFromStorage(contentId);
        if (existing) {
          await this.taskService.updateTask(existing.id, { context: this.taskContext.trim() });
        }
      } else {
        await this.taskService.createTask({
          context: this.taskContext.trim(),
          contentId,
        });
      }
      this.closeTaskModal();
      this.reloadContents();
    } catch (err: any) {
      this.taskError.set(err || 'Error al guardar el reto.');
    } finally {
      this.savingTask.set(false);
    }
  }
}
