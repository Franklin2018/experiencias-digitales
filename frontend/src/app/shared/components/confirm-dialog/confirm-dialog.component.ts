import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [NgIf],
  template: `
    <div class="dialog-overlay" *ngIf="visible">
      <div class="dialog">
        <h3>{{ title }}</h3>
        <p class="message">
            {{ message }}
        </p>          
        <p
          class="description"
          *ngIf="description">
          {{ description }}
        </p>
        <div class="dialog-actions">
          <button class="btn-secondary" (click)="onCancel()">{{ cancelText }}</button>
          <button class="btn-primary" (click)="onConfirm()">{{ confirmText }}</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dialog-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }
    .dialog {
      background: white;
      padding: 1.5rem;
      border-radius: var(--radius-lg);
      max-width: 400px;
      width: 90%;
      box-shadow: var(--shadow-lg);
    }
    h3 {
      margin: 0 0 0.5rem;
      font-size: 1.125rem;
    }
    .message {
      margin: 0 0 .5rem;
      color: var(--color-text-muted);
      font-size: .875rem;
    }

    .description {
      margin: 0 0 1.5rem;
      color: var(--color-text-muted);
      font-size: .8rem;
      line-height: 1.4;
    }
    .dialog-actions {
      display: flex;
      gap: 0.75rem;
      justify-content: flex-end;
      flex-wrap: wrap;
    }
    button {
      padding: 0.5rem 1rem;
      border-radius: var(--radius-md);
      border: none;
      cursor: pointer;
      font-weight: 500;
      font-size: 0.875rem;
    }
    .btn-secondary {
      background: var(--color-background);
      color: var(--color-text);
    }
    .btn-primary {
      background: var(--color-primary);
      color: white;
    }

    @media (max-width: 640px) {
      .dialog {
        padding: 1.25rem;
      }

      .dialog-actions {
        justify-content: stretch;
      }

      .dialog-actions button {
        flex: 1 1 auto;
      }
    }
  `]
})
export class ConfirmDialogComponent {
  @Input() visible = false;
  @Input() title = 'Confirmar';
  @Input() message = '¿Estás seguro?';
  @Input() confirmText = 'Confirmar';
  @Input() cancelText = 'Cancelar';
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
  @Input() description = '';

  onConfirm() {
    this.confirm.emit();
  }

  onCancel() {
    this.cancel.emit();
  }
}
