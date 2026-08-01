import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ContentService } from '../../services/content.service';
import { FileService } from '../../../files/services/file.service';
import { ContentFormComponent } from '../../components/content-form/content-form.component';
import { ContentItemComponent } from '../../components/content-item/content-item.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { Content } from '../../models/content.model';

@Component({
  selector: 'app-content-manager',
  standalone: true,
  imports: [
    CommonModule,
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
        <p class="subtitle">Organiza los contenidos de esta experiencia digital</p>
      </div>
    </div>

    <!-- Error de carga -->
    <div *ngIf="error()" class="alert alert-error">
      {{ error() }}
      <button class="btn-retry" (click)="reloadContents()">Reintentar</button>
    </div>

    <div class="manager-body">
      <!-- Formulario: visible siempre que showForm sea true -->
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

        <!-- Estado vacío: no hay contenidos y no estamos cargando -->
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
            (filesChanged)="reloadContents()">
          </app-content-item>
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
  private readonly contentService = inject(ContentService);

  experienceId = '';
  showForm = signal(false);
  showDeleteDialog = false;
  contentToDelete: string | null = null;
  contentNameToDelete = '';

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
    this.reloadContents();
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

    // const dto = {
    //   items: reordered.map((c, i) => ({ id: c.id, order: i })),
    // };

    //nuevo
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
}
