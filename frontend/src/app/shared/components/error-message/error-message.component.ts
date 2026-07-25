import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-error-message',
  standalone: true,
  template: `
    <div class="error-message">
      <span>⚠️</span>
      <p>{{ message }}</p>
    </div>
  `,
  styles: [`
    .error-message {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem;
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: var(--radius-md);
      color: var(--color-error);
    }
    p {
      margin: 0;
      font-size: 0.875rem;
    }
  `]
})
export class ErrorMessageComponent {
  @Input() message = 'Ha ocurrido un error. Inténtalo de nuevo.';
}
