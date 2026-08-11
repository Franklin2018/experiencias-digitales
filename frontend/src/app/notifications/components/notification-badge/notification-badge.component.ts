import { Component, inject, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-notification-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button class="badge-btn" (click)="togglePanel.emit()" title="Notificaciones">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
      </svg>
      <span class="badge-count" *ngIf="unreadCount() > 0">{{ unreadCount() }}</span>
    </button>
  `,
  styles: [`
    .badge-btn {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: none;
      background: #f1f5f9;
      color: #4b5563;
      cursor: pointer;
      transition: all 0.2s;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }
    .badge-btn:hover {
      background: #e2e8f0;
      color: #1e293b;
      transform: scale(1.05);
    }
    .badge-count {
      position: absolute;
      top: -2px;
      right: -2px;
      min-width: 20px;
      height: 20px;
      padding: 0 6px;
      border-radius: 999px;
      background: #ef4444;
      color: white;
      font-size: 0.7rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 6px rgba(239,68,68,0.4);
      animation: popIn 0.3s ease;
    }
    @keyframes popIn {
      from { transform: scale(0); }
      to { transform: scale(1); }
    }
  `]
})
export class NotificationBadgeComponent {
  private readonly notificationService = inject(NotificationService);
  unreadCount = this.notificationService.unreadCount;
  togglePanel = output<void>();
}
