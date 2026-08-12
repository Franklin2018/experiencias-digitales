import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SelectableContent {
  id: string;
  name: string;
  type: 'letter' | 'video' | 'recognition' | 'time_capsule';
  description: string;
  illustrationUrl: string;
  selected: boolean;
}

@Component({
  selector: 'app-share-content-selector',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="selector-overlay" *ngIf="isOpen()" (click)="onCancel()">
      <div class="selector-card" (click)="$event.stopPropagation()">
        <div class="selector-header">
          <h3>✨ Selecciona lo que quieres compartir</h3>
          <p>Elige los contenidos que deseas hacer públicos. Lo demás permanecerá privado.</p>
          <button class="close-btn" (click)="onCancel()">✕</button>
        </div>

        <div class="selector-body">
          <div
            class="content-row"
            *ngFor="let content of contents(); let i = index"
            [class.selected]="content.selected"
            (click)="toggleContent(i)">

            <div class="row-visual">
              <img [src]="content.illustrationUrl" [alt]="content.name" loading="lazy">
            </div>

            <div class="row-info">
              <h4 class="row-name">{{ content.name }}</h4>
              <p class="row-desc">{{ content.description }}</p>
            </div>

            <div class="row-check">
              <div class="check-circle" [class.checked]="content.selected">
                <svg *ngIf="content.selected" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
            </div>
          </div>

          <div class="validation-msg" *ngIf="showValidation()">
            ⚠️ Debes seleccionar al menos un contenido para compartir.
          </div>
        </div>

        <div class="selector-footer">
          <button class="btn-secondary" (click)="onCancel()">Cancelar</button>
          <button class="btn-primary" [disabled]="selectedCount() === 0" (click)="onConfirm()">
            Confirmar selección ({{ selectedCount() }})
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .selector-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.5);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      z-index: 1100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      animation: fadeIn 0.25s ease;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .selector-card {
      background: white;
      border-radius: 24px;
      width: 100%;
      max-width: 520px;
      max-height: 85vh;
      display: flex;
      flex-direction: column;
      box-shadow: 0 25px 60px rgba(0,0,0,0.25);
      animation: slideUp 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      overflow: hidden;
    }
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(24px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .selector-header {
      padding: 1.5rem 1.5rem 0.75rem;
      position: relative;
      text-align: center;
      border-bottom: 1px solid #f1f5f9;
    }
    .selector-header h3 {
      margin: 0 0 0.35rem;
      font-size: 1.2rem;
      font-weight: 700;
      color: #1e293b;
    }
    .selector-header p {
      margin: 0 0 0.75rem;
      font-size: 0.85rem;
      color: #64748b;
      line-height: 1.4;
    }
    .close-btn {
      position: absolute;
      top: 1rem;
      right: 1rem;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: none;
      background: #f1f5f9;
      color: #64748b;
      cursor: pointer;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .close-btn:hover {
      background: #e2e8f0;
      color: #1e293b;
    }
    .selector-body {
      padding: 0.75rem 1rem;
      overflow-y: auto;
      flex: 1;
    }
    .content-row {
      display: flex;
      align-items: center;
      gap: 0.875rem;
      padding: 0.75rem;
      border-radius: 16px;
      cursor: pointer;
      transition: all 0.2s;
      border: 2px solid transparent;
      margin-bottom: 0.5rem;
    }
    .content-row:hover {
      background: #f8fafc;
    }
    .content-row.selected {
      background: #eef2ff;
      border-color: #6366f1;
    }
    .row-visual {
      width: 52px;
      height: 52px;
      border-radius: 14px;
      overflow: hidden;
      flex-shrink: 0;
      background: #f1f5f9;
    }
    .row-visual img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .row-info {
      flex: 1;
      min-width: 0;
    }
    .row-name {
      margin: 0 0 0.15rem;
      font-size: 0.95rem;
      font-weight: 600;
      color: #1e293b;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .row-desc {
      margin: 0;
      font-size: 0.8rem;
      color: #64748b;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .row-check {
      flex-shrink: 0;
    }
    .check-circle {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: 2px solid #cbd5e1;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .check-circle.checked {
      background: #6366f1;
      border-color: #6366f1;
    }
    .validation-msg {
      text-align: center;
      color: #ef4444;
      font-size: 0.85rem;
      font-weight: 500;
      padding: 0.5rem;
      margin-top: 0.25rem;
    }
    .selector-footer {
      padding: 1rem 1.5rem 1.5rem;
      border-top: 1px solid #f1f5f9;
      display: flex;
      gap: 0.75rem;
      justify-content: flex-end;
    }
    .btn-secondary {
      padding: 0.7rem 1.25rem;
      border-radius: 12px;
      border: none;
      background: #f1f5f9;
      color: #64748b;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-secondary:hover {
      background: #e2e8f0;
      color: #1e293b;
    }
    .btn-primary {
      padding: 0.7rem 1.25rem;
      border-radius: 12px;
      border: none;
      background: linear-gradient(135deg, #6366f1, #7c3aed);
      color: white;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      box-shadow: 0 4px 14px rgba(99,102,241,0.3);
    }
    .btn-primary:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(99,102,241,0.4);
    }
    .btn-primary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    @media (max-width: 480px) {
      .selector-card { max-height: 92vh; border-radius: 20px 20px 0 0; }
      .selector-footer { flex-direction: column; }
      .selector-footer button { width: 100%; justify-content: center; }
    }
  `]
})
export class ShareContentSelectorComponent {
  isOpen = input.required<boolean>();
  contents = input.required<SelectableContent[]>();
  confirm = output<string[]>();
  cancel = output<void>();

  showValidation = signal(false);

  selectedCount(): number {
    return this.contents().filter(c => c.selected).length;
  }

  toggleContent(index: number): void {
    const list = this.contents();
    if (list[index]) {
      list[index].selected = !list[index].selected;
      this.showValidation.set(false);
    }
  }

  onConfirm(): void {
    const selected = this.contents().filter(c => c.selected).map(c => c.id);
    if (selected.length === 0) {
      this.showValidation.set(true);
      return;
    }
    this.confirm.emit(selected);
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
