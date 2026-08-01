import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileItem, FileType, formatBytes, getFileEmoji } from '../../models/file.model';

@Component({
  selector: 'app-file-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="file-card">
      <div class="file-preview">
        <img *ngIf="file.type === FileType.IMAGE" [src]="file.url" [alt]="file.originalName" loading="lazy" />
        <video *ngIf="file.type === FileType.VIDEO" [src]="file.url" preload="metadata" controls></video>
        <audio *ngIf="file.type === FileType.AUDIO" [src]="file.url" preload="metadata" controls></audio>
        <div *ngIf="file.type === FileType.DOCUMENT" class="doc-preview">
          <span class="doc-icon">{{ getFileEmoji(file.type) }}</span>
          <a [href]="file.url" target="_blank" rel="noopener" class="doc-link">Ver PDF</a>
        </div>
      </div>
      <div class="file-info">
        <div class="file-name" [title]="file.originalName">{{ file.originalName }}</div>
        <div class="file-meta">{{ formatSize(file.size) }} · {{ file.format.toUpperCase() }}</div>
      </div>
      <div class="file-actions">
        <button class="action-btn move-up" (click)="moveUp.emit()" title="Subir">▲</button>
        <button class="action-btn move-down" (click)="moveDown.emit()" title="Bajar">▼</button>
        <button class="action-btn delete" (click)="delete.emit()" title="Eliminar">🗑</button>
      </div>
    </div>
  `,
  styleUrls: ['./file-card.component.css']
})
export class FileCardComponent {
  @Input({ required: true }) file!: FileItem;
  @Output() delete = new EventEmitter<void>();
  @Output() moveUp = new EventEmitter<void>();
  @Output() moveDown = new EventEmitter<void>();

  readonly FileType = FileType;

  formatSize(bytes: number): string {
    return formatBytes(bytes);
  }

  getFileEmoji(type: FileType): string {
    return getFileEmoji(type);
  }
}
