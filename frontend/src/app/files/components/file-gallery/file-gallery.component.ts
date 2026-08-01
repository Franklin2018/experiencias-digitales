import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileCardComponent } from '../file-card/file-card.component';
import { FileItem } from '../../models/file.model';
import { FileService } from '../../services/file.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-file-gallery',
  standalone: true,
  imports: [CommonModule, FileCardComponent, ConfirmDialogComponent],
  template: `
    <div class="gallery-header">
      <h4>📎 Archivos ({{ files.length }})</h4>
    </div>

    <div class="gallery-grid" *ngIf="files.length > 0">
      <app-file-card
        *ngFor="let file of sortedFiles; let i = index"
        [file]="file"
        (delete)="confirmDelete(file.id, file.originalName)"
        (moveUp)="moveFile(i, -1)"
        (moveDown)="moveFile(i, 1)">
      </app-file-card>
    </div>

    <div class="gallery-empty" *ngIf="files.length === 0">
      <p>No hay archivos subidos aún.</p>
    </div>

    <app-confirm-dialog
      [visible]="showDeleteDialog"
      title="Eliminar archivo"
      [message]="'¿Deseas eliminar el archivo ' + fileNameToDelete + '?'"
      confirmText="Eliminar"
      cancelText="Cancelar"
      (confirm)="deleteConfirmed()"
      (cancel)="showDeleteDialog = false">
    </app-confirm-dialog>
  `,
  styleUrls: ['./file-gallery.component.css']
})
export class FileGalleryComponent {
  private readonly fileService = inject(FileService);

  @Input({ required: true }) files: FileItem[] = [];
  @Input() contentId!: string;
  @Output() reordered = new EventEmitter<void>();

  showDeleteDialog = false;
  fileToDelete: string | null = null;
  fileNameToDelete = '';

  get sortedFiles(): FileItem[] {
    return [...this.files].sort((a, b) => a.order - b.order);
  }

  moveFile(index: number, direction: number): void {
    const sorted = this.sortedFiles;
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= sorted.length) return;

    const reordered = [...sorted];
    const temp = reordered[index];
    reordered[index] = reordered[newIndex];
    reordered[newIndex] = temp;

    // const dto = {
    //   items: reordered.map((f, i) => ({ id: f.id, order: i })),
    // };

    //nuevo
    const items = reordered.map((f, i) => ({ id: f.id, order: i }));

    this.fileService.reorderFiles(items).then(() => {
      this.reordered.emit();
    }).catch((err) => {
      console.error(err);
    });
  }

  confirmDelete(id: string, name: string): void {
    this.fileToDelete = id;
    this.fileNameToDelete = name;
    this.showDeleteDialog = true;
  }

  deleteConfirmed(): void {
    if (!this.fileToDelete) return;
    this.fileService.deleteFile(this.fileToDelete)
      .then(() => this.reordered.emit())
      .catch((err) => console.error(err))
      .finally(() => {
        this.showDeleteDialog = false;
        this.fileToDelete = null;
        this.fileNameToDelete = '';
      });
  }
}
