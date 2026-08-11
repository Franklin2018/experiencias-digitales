import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="spinner-container" [class.overlay]="overlay()" [class.inline]="!overlay()">
      <div class="spinner-ring">
        <div class="spinner-dot"></div>
      </div>
      <p *ngIf="message()">{{ message() }}</p>
    </div>
  `,
  styles: [`
    .spinner-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;
    }
    .spinner-container.overlay {
      position: fixed;
      inset: 0;
      background: rgba(255,255,255,0.85);
      backdrop-filter: blur(4px);
      z-index: 9999;
      animation: fadeIn 0.3s ease;
    }
    .spinner-container.inline {
      padding: 3rem 1rem;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .spinner-ring {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 3px solid #e2e8f0;
      border-top-color: #6366f1;
      animation: spin 0.9s linear infinite;
      position: relative;
    }
    .spinner-dot {
      position: absolute;
      top: -4px;
      left: 50%;
      transform: translateX(-50%);
      width: 10px;
      height: 10px;
      background: #6366f1;
      border-radius: 50%;
      box-shadow: 0 0 8px rgba(99,102,241,0.4);
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    p {
      color: #64748b;
      font-size: 0.9rem;
      font-weight: 500;
      margin: 0;
    }
  `]
})
export class LoadingSpinnerComponent {
  overlay = input(false);
  message = input('');
}
