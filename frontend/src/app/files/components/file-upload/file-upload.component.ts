import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileService } from '../../services/file.service';
import { FileItem, FILE_VALIDATION_RULES, formatBytes, FileTypeCategory, getFileCategory, FileType, mapCategoryToFileType } from '../../models/file.model';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="upload-zone"
         [class.dragover]="isDragOver()"
         (dragover)="onDragOver($event)"
         (dragleave)="onDragLeave($event)"
         (drop)="onDrop($event)">

      <input #fileInput
             type="file"
             [multiple]="true"
             [accept]="acceptAttr"
             (change)="onFileSelected($event)"
             style="display:none" />

      <div class="upload-prompt" (click)="fileInput.click()">
        <div class="upload-icon">📁</div>
        <p class="upload-title">Arrastra archivos aquí o haz clic para seleccionar</p>
        <p class="upload-hint">{{ hintText }}</p>
      </div>
    </div>

    <!-- Lista de archivos en cola -->
    <div class="queue-list" *ngIf="queue().length > 0">
      <div class="queue-item" *ngFor="let item of queue(); let i = index"
           [class.error]="item.status === 'error'"
           [class.done]="item.status === 'done'">
        <div class="queue-preview">
          <img *ngIf="isImage(item.file.type)" [src]="getPreviewUrl(item.file)" alt="" />
          <span *ngIf="!isImage(item.file.type)" class="file-emoji">{{ getFileEmoji(item.file.type) }}</span>
        </div>
        <div class="queue-info">
          <div class="queue-name">{{ item.file.name }}</div>
          <div class="queue-meta">{{ formatSize(item.file.size) }}</div>
          <div class="queue-progress" *ngIf="item.status === 'uploading'">
            <div class="progress-bar" [style.width.%]="item.progress"></div>
          </div>
          <div class="queue-status" *ngIf="item.status === 'error'">
            ❌ {{ item.error }}
          </div>
          <div class="queue-status" *ngIf="item.status === 'done'">
            ✅ Subido
          </div>
        </div>
        <button class="queue-remove" (click)="removeFromQueue(i)" title="Quitar">✕</button>
      </div>
    </div>

    <!-- Errores de validación -->
    <div class="validation-errors" *ngIf="validationErrors().length > 0">
      <div class="val-error" *ngFor="let err of validationErrors()">⚠️ {{ err }}</div>
    </div>

    <!-- Contadores por tipo -->
    <div class="type-counters" *ngIf="showCounters">
      <div class="counter" *ngFor="let rule of FILE_VALIDATION_RULES"
           [class.at-limit]="counts()[rule.category] >= rule.maxCount">
        <span class="counter-label">{{ rule.label }}</span>
        <span class="counter-value">{{ counts()[rule.category] }} / {{ rule.maxCount }}</span>
      </div>
    </div>
  `,
  styleUrls: ['./file-upload.component.css']
})
export class FileUploadComponent {
  private readonly fileService = inject(FileService);

  @Input() contentId?: string;
  @Input() existingFiles: FileItem[] = [];
  @Input() showCounters = true;
  @Output() filesQueued = new EventEmitter<File[]>();

  readonly FILE_VALIDATION_RULES = FILE_VALIDATION_RULES;
  readonly queue = this.fileService.uploadQueue;
  readonly isDragOver = signal(false);
  readonly validationErrors = signal<string[]>([]);

  get counts() {
    return signal(this.fileService.getCountsByCategory([
      ...this.existingFiles,
      ...this.queue().map(q => ({
        id: '',
        originalName: q.file.name,
        physicalName: '',
        type: mapCategoryToFileType(getFileCategory(q.file.type) || 'image'),
        format: q.file.name.split('.').pop()?.toLowerCase() || '',
        size: q.file.size,
        url: '',
        contentId: this.contentId || '',
        order: 0,
        createdAt: '',
        updatedAt: '',
      } as FileItem))
    ]));
  }

  get acceptAttr(): string {
    return FILE_VALIDATION_RULES.flatMap(r => r.mimeTypes).join(',');
  }

  get hintText(): string {
    return FILE_VALIDATION_RULES
      .map(r => `${r.label}: ${r.extensions.map(e => '.' + e).join(', ')} (máx. ${formatBytes(r.maxSizeBytes)})`)
      .join(' · ');
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(true);
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(false);
    const files = event.dataTransfer?.files;
    if (files) this.handleFiles(Array.from(files));
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) this.handleFiles(Array.from(input.files));
    input.value = '';
  }

  private handleFiles(files: File[]): void {
    this.validationErrors.set([]);
    const errors: string[] = [];
    const currentFiles = [
      ...this.existingFiles,
      ...this.queue().map(q => ({
        id: '',
        originalName: q.file.name,
        physicalName: '',
        type: mapCategoryToFileType(getFileCategory(q.file.type) || 'image'),
        format: q.file.name.split('.').pop()?.toLowerCase() || '',
        size: q.file.size,
        url: '',
        contentId: this.contentId || '',
        order: 0,
        createdAt: '',
        updatedAt: '',
      } as FileItem))
    ];

    for (const file of files) {
      const result = this.fileService.validateFile(file, currentFiles);
      if (result.valid) {
        this.fileService.addToQueue(file);
      } else {
        errors.push(`${file.name}: ${result.error}`);
      }
    }

    if (errors.length > 0) {
      this.validationErrors.set(errors);
    }

    this.filesQueued.emit(files);
  }

  removeFromQueue(index: number): void {
    this.fileService.removeFromQueue(index);
  }

  isImage(mimeType: string): boolean {
    return mimeType.startsWith('image/');
  }

  getPreviewUrl(file: File): string {
    return URL.createObjectURL(file);
  }

  getFileEmoji(mimeType: string): string {
    if (mimeType.startsWith('video/')) return '🎬';
    if (mimeType.startsWith('audio/')) return '🎵';
    if (mimeType === 'application/pdf') return '📄';
    return '📎';
  }

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }
}
