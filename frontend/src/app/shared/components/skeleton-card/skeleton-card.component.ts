import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="skeleton-card" [class.skeleton-list]="layout() === 'list'">
      <div class="skeleton-header">
        <div class="skeleton-line skeleton-title"></div>
        <div class="skeleton-badge"></div>
      </div>
      <div class="skeleton-body">
        <div class="skeleton-line skeleton-text"></div>
        <div class="skeleton-line skeleton-text short"></div>
      </div>
      <div class="skeleton-footer">
        <div class="skeleton-btn"></div>
        <div class="skeleton-actions">
          <div class="skeleton-icon"></div>
          <div class="skeleton-icon"></div>
          <div class="skeleton-icon"></div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .skeleton-card {
      background: white;
      border: 1px solid #ececec;
      border-radius: 18px;
      padding: 1.75rem;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.6; }
    }
    .skeleton-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
    }
    .skeleton-line {
      background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
      border-radius: 8px;
    }
    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
    .skeleton-title {
      height: 22px;
      width: 60%;
    }
    .skeleton-badge {
      width: 80px;
      height: 26px;
      border-radius: 999px;
      background: #f1f5f9;
      animation: shimmer 1.5s infinite;
      background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
      background-size: 200% 100%;
    }
    .skeleton-body {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .skeleton-text {
      height: 16px;
      width: 100%;
    }
    .skeleton-text.short {
      width: 70%;
    }
    .skeleton-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1rem;
      border-top: 1px solid #f1f5f9;
    }
    .skeleton-btn {
      width: 90px;
      height: 36px;
      border-radius: 999px;
      background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    .skeleton-actions {
      display: flex;
      gap: 0.5rem;
    }
    .skeleton-icon {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    /* Layout lista (para experience-public u otras vistas) */
    .skeleton-list {
      flex-direction: row;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
    }
    .skeleton-list .skeleton-header {
      flex: 1;
      flex-direction: column;
      gap: 0.5rem;
    }
    .skeleton-list .skeleton-badge {
      width: 60px;
      height: 20px;
    }
    .skeleton-list .skeleton-body,
    .skeleton-list .skeleton-footer {
      display: none;
    }
    @media (max-width: 640px) {
      .skeleton-list {
        flex-direction: column;
        align-items: stretch;
      }
      .skeleton-list .skeleton-body,
      .skeleton-list .skeleton-footer {
        display: flex;
      }
    }
  `]
})
export class SkeletonCardComponent {
  layout = input<'card' | 'list'>('card');
}
