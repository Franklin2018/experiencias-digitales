import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Content } from '../../models/content.model';
import { FileGalleryComponent } from '../../../files/components/file-gallery/file-gallery.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-content-item',
  standalone: true,
  imports: [CommonModule, FileGalleryComponent, ConfirmDialogComponent],
  template: `
    <div class="content-item">
      <div class="content-header">
        <div class="content-info">
          <div class="content-order">{{ order + 1 }}</div>
          <div class="content-details">
            <h4 class="content-name">{{ content.name }}</h4>
            <div class="content-meta">
              <span class="content-type-badge" [class]="'type-' + kind">
                {{ kind === 'message' ? '💬 Mensaje' : '📎 Archivos' }}
              </span>
              <span class="content-count" *ngIf="kind === 'files' && fileCount > 0">
                {{ fileCount }} archivo{{ fileCount > 1 ? 's' : '' }}
              </span>
              <span class="content-count" *ngIf="kind === 'message' && content.message">
                Texto guardado
              </span>
            </div>
          </div>
        </div>
        <div class="content-actions">
          <button class="action-btn" (click)="moveUp.emit()" title="Subir">▲</button>
          <button class="action-btn" (click)="moveDown.emit()" title="Bajar">▼</button>
          <button class="action-btn danger" (click)="confirmDelete()" title="Eliminar">🗑</button>
        </div>
      </div>

      <!-- Preview de archivos si aplica -->
      <div class="content-files" *ngIf="kind === 'files' && content.files && content.files.length > 0">
        <app-file-gallery
          [files]="content.files"
          [contentId]="content.id"
          (reordered)="filesChanged.emit()">
        </app-file-gallery>
      </div>

      <!-- Preview de mensaje si aplica -->
      <div class="content-message-preview" *ngIf="kind === 'message' && content.message">
        <p>"{{ content.message.text | slice:0:120 }}{{ content.message.text.length > 120 ? '...' : '' }}"</p>
      </div>
    </div>

    <app-confirm-dialog
      [visible]="showDeleteDialog"
      title="Eliminar contenido"
      [message]="'¿Deseas eliminar el contenido ' + content.name + '?'"
      confirmText="Eliminar"
      cancelText="Cancelar"
      (confirm)="deleteConfirmed()"
      (cancel)="showDeleteDialog = false">
    </app-confirm-dialog>
  `,
  styleUrls: ['./content-item.component.css']
})
export class ContentItemComponent {
  @Input({ required: true }) content!: Content;
  @Input() order = 0;
  @Output() delete = new EventEmitter<void>();
  @Output() moveUp = new EventEmitter<void>();
  @Output() moveDown = new EventEmitter<void>();
  @Output() filesChanged = new EventEmitter<void>();

  showDeleteDialog = false;

  get kind(): 'message' | 'files' {
    return this.content.files && this.content.files.length > 0 ? 'files' : 'message';
  }

  get fileCount(): number {
    return this.content.files?.length ?? 0;
  }

  confirmDelete(): void {
    this.showDeleteDialog = true;
  }

  deleteConfirmed(): void {
    this.showDeleteDialog = false;
    this.delete.emit();
  }
}
