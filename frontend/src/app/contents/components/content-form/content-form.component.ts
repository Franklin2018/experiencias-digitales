import { Component, Input, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContentService } from '../../services/content.service';
import { FileService } from '../../../files/services/file.service';
import { MessageService } from '../../../messages/services/message.service';
import { FileUploadComponent } from '../../../files/components/file-upload/file-upload.component';
import { FileGalleryComponent } from '../../../files/components/file-gallery/file-gallery.component';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { FileItem } from '../../../files/models/file.model';
import { Content, ContentType } from '../../models/content.model';
import { MessageType } from 'src/app/messages/models/message.model';

type ContentKind = 'message' | 'files';

@Component({
  selector: 'app-content-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FileUploadComponent,
    FileGalleryComponent,
    ConfirmDialogComponent,
  ],
  template: `
    <div class="content-form-card">
      <div class="form-header">
        <h3>{{ isEditing ? 'Editar contenido' : 'Nuevo contenido' }}</h3>
        <button class="btn-close" (click)="onCancel()">✕</button>
      </div>

      <div class="form-body">
        <div class="form-group">
          <label for="contentName">Nombre del contenido</label>
          <input
            id="contentName"
            type="text"
            [(ngModel)]="name"
            placeholder="Ej: Carta de cumpleaños"
            maxlength="200"
            class="form-input" />
        </div>

        <div class="form-group" *ngIf="!isEditing">
          <label>Tipo de contenido</label>
          <div class="type-selector">
            <button
              type="button"
              class="type-option"
              [class.active]="kind === 'message'"
              (click)="selectKind('message')">
              <span class="type-icon">💬</span>
              <span class="type-label">Mensaje de texto</span>
            </button>
            <button
              type="button"
              class="type-option"
              [class.active]="kind === 'files'"
              (click)="selectKind('files')">
              <span class="type-icon">📎</span>
              <span class="type-label">Archivos</span>
            </button>
          </div>
        </div>

        <div class="form-group" *ngIf="kind === 'message'">
          <label for="messageTitle">Título del mensaje (opcional)</label>
          <input
            id="messageTitle"
            type="text"
            [(ngModel)]="messageTitle"
            placeholder="Ej: Mi carta para ti"
            maxlength="300"
            class="form-input" />

          <label for="messageText" style="margin-top: 0.75rem;">Mensaje</label>
          <textarea
            id="messageText"
            [(ngModel)]="messageText"
            placeholder="Escribe aquí tu mensaje personalizado..."
            rows="6"
            maxlength="3000"
            class="form-textarea"></textarea>
          <div class="char-count">{{ messageText.length }} / 3000</div>
        </div>

        <ng-container *ngIf="kind === 'files'">
          <div class="form-group">
            <label for="contentTitle">Título del contenido</label>
            <input
              id="contentTitle"
              type="text"
              [(ngModel)]="title"
              placeholder="Ej: Un recuerdo inolvidable"
              maxlength="50"
              class="form-input" />
            <div class="char-count">{{ title.length }} / 50</div>
          </div>

          <div class="form-group">
            <label for="contentDescription">Descripción (opcional)</label>
            <textarea
              id="contentDescription"
              [(ngModel)]="description"
              placeholder="Dale contexto al destinatario sobre lo que va a ver..."
              rows="4"
              maxlength="550"
              class="form-textarea"></textarea>
            <div class="char-count">{{ description.length }} / 550</div>
          </div>

          <div class="form-group">
            <label>Archivos</label>
            <app-file-upload
              [existingFiles]="existingFiles()"
              [showCounters]="true"
              (filesQueued)="onFilesQueued($event)">
            </app-file-upload>
          </div>
        </ng-container>
      </div>

      <div class="form-footer">
        <div class="form-error" *ngIf="formError()">{{ formError() }}</div>
        <div class="form-actions">
          <button class="btn btn-secondary" (click)="onCancel()">Cancelar</button>
          <button
            class="btn btn-primary"
            [disabled]="saving()"
            (click)="onSave()">
            {{ saving() ? 'Guardando...' : 'Guardar contenido' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./content-form.component.css']
})
export class ContentFormComponent {
  private readonly contentService = inject(ContentService);
  private readonly fileService = inject(FileService);
  private readonly messageService = inject(MessageService);

  @Input() experienceId!: string;
  @Input() editContent?: Content;
  @Output() saved = new EventEmitter<Content>();
  @Output() cancelled = new EventEmitter<void>();

  name = '';
  kind: ContentKind = 'files';
  messageTitle = '';
  messageText = '';
  title = '';
  description = '';
  saving = signal(false);
  formError = signal<string | null>(null);
  existingFiles = signal<FileItem[]>([]);

  get isEditing(): boolean {
    return !!this.editContent;
  }

  ngOnInit(): void {
    if (this.editContent) {
      this.name = this.editContent.name;
      this.kind = this.editContent.files && this.editContent.files.length > 0 ? 'files' : 'message';
      if (this.editContent.message) {
        this.messageTitle = this.editContent.message.title || '';
        this.messageText = this.editContent.message.text;
      }
      this.title = this.editContent.title || '';
      this.description = this.editContent.description || '';
      if (this.editContent.files) {
        this.existingFiles.set(this.editContent.files);
      }
    }
  }

  selectKind(k: ContentKind): void {
    this.kind = k;
    this.formError.set(null);
  }

  onFilesQueued(files: File[]): void {
    // Los archivos se acumulan en el servicio; la validación ya ocurrió
  }

  onCancel(): void {
    this.fileService.clearQueue();
    this.cancelled.emit();
  }

  async onSave(): Promise<void> {
    this.formError.set(null);

    if (!this.name.trim()) {
      this.formError.set('El nombre del contenido es obligatorio.');
      return;
    }

    if (this.kind === 'message' && !this.messageText.trim()) {
      this.formError.set('El mensaje no puede estar vacío.');
      return;
    }

    if (this.kind === 'files' && !this.title.trim()) {
      this.formError.set('El título del contenido es obligatorio.');
      return;
    }

    this.saving.set(true);

    try {
      if (this.isEditing && this.editContent) {
        await this.saveEdit(this.editContent);
      } else {
        await this.saveNew();
      }
    } catch (err: any) {
      this.formError.set(err || 'Error al guardar el contenido.');
    } finally {
      this.saving.set(false);
    }
  }

  private async saveNew(): Promise<void> {
    const dto = {
      name: this.name.trim(),
      type: ContentType.LETTER,
      experienceId: this.experienceId,
      order: this.contentService.contents().length,
      ...(this.kind === 'files' && {
        title: this.title.trim(),
        description: this.description.trim() || undefined,
      }),
    };

    const content = await this.contentService.createContent(dto);

    if (this.kind === 'message') {
      await this.messageService.createMessage({
        title: this.messageTitle.trim() || undefined,
        text: this.messageText.trim(),
        contentId: content.id,
        type: MessageType.INTRODUCTION,
      });
    }

    if (this.kind === 'files') {
      await this.fileService.uploadQueueFiles(content.id);
    }

    this.fileService.clearQueue();
    this.saved.emit(content);
  }

  private async saveEdit(original: Content): Promise<void> {
    const updatedContent = await this.contentService.updateContent(original.id, {
      name: this.name.trim(),
      ...(this.kind === 'files' && {
        title: this.title.trim(),
        description: this.description.trim() || undefined,
      }),
    });

    if (this.kind === 'message') {
      if (original.message) {
        await this.messageService.updateMessage(original.message.id, {
          title: this.messageTitle.trim() || undefined,
          text: this.messageText.trim(),
        });
      } else {
        await this.messageService.createMessage({
          title: this.messageTitle.trim() || undefined,
          text: this.messageText.trim(),
          contentId: original.id,
          type: MessageType.INTRODUCTION,
        });
      }
    }

    if (this.kind === 'files') {
      await this.fileService.uploadQueueFiles(original.id);
    }

    this.fileService.clearQueue();
    this.saved.emit(updatedContent);
  }
}
