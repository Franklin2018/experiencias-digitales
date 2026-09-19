import { Component, inject, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';
import { Notification } from '../../models/notification.model';

@Component({
  selector: 'app-notification-panel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="panel-overlay" (click)="onClose()" *ngIf="isOpen()"></div>
    <div class="panel" *ngIf="isOpen()">
      <div class="panel-header">
        <h3>🔔 Notificaciones</h3>
        <button class="mark-all-btn" *ngIf="unreadCount() > 0" (click)="markAllRead()">
          Marcar todas como leídas
        </button>
        <button class="close-btn" (click)="onClose()">✕</button>
      </div>

      <div class="panel-body">
        <div class="loading-state" *ngIf="loading()">
          <div class="spinner-small"></div>
          <span>Cargando...</span>
        </div>

        <div class="empty-state" *ngIf="!loading() && notifications().length === 0">
          <span class="empty-icon">📭</span>
          <p>No tienes notificaciones</p>
        </div>

        <div class="notification-list" *ngIf="!loading() && notifications().length > 0">
          <div
            class="notification-item"
            *ngFor="let notification of notifications()"
            [class.unread]="!notification.isRead"
            (click)="onNotificationClick(notification)">
            <div class="notification-dot" *ngIf="!notification.isRead"></div>
            <div class="notification-content">
              <p class="notification-message">{{ notification.message }}</p>
              <span class="notification-time">{{ formatDate(notification.createdAt) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Popup de detalle: mensaje completo + confirmar lectura -->
    <div class="modal-overlay" *ngIf="selectedNotification()" (click)="closeModal()">
      <div class="modal-box" (click)="$event.stopPropagation()">
        <button class="modal-close" (click)="closeModal()">✕</button>
        <p class="modal-message">{{ selectedNotification()!.message }}</p>
        <span class="modal-time">{{ formatDate(selectedNotification()!.createdAt) }}</span>
        <button class="modal-accept-btn" (click)="acceptNotification()">
          Aceptar
        </button>
      </div>
    </div>
  `,
  styles: [`
    .panel-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.2);
      z-index: 998;
    }
    .panel {
      position: fixed;
      top: 0;
      right: 0;
      width: 380px;
      max-width: 100%;
      height: 100vh;
      background: white;
      z-index: 999;
      display: flex;
      flex-direction: column;
      box-shadow: -8px 0 40px rgba(0,0,0,0.12);
      animation: slideIn 0.3s ease;
    }
    @keyframes slideIn {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }
    .panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid #e2e8f0;
    }
    .panel-header h3 {
      margin: 0;
      font-size: 1.15rem;
      font-weight: 700;
      color: #1e293b;
    }
    .mark-all-btn {
      font-size: 0.75rem;
      color: #6366f1;
      background: none;
      border: none;
      cursor: pointer;
      font-weight: 600;
      white-space: nowrap;
    }
    .mark-all-btn:hover {
      color: #4f46e5;
      text-decoration: underline;
    }
    .close-btn {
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
    .panel-body {
      flex: 1;
      overflow-y: auto;
      padding: 0.5rem 0;
    }
    .loading-state {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      padding: 3rem;
      color: #64748b;
    }
    .spinner-small {
      width: 20px;
      height: 20px;
      border: 2px solid #e2e8f0;
      border-top-color: #6366f1;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .empty-state {
      text-align: center;
      padding: 3rem 1.5rem;
    }
    .empty-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: 0.75rem;
    }
    .empty-state p {
      color: #64748b;
      margin: 0;
    }
    .notification-list {
      display: flex;
      flex-direction: column;
    }
    .notification-item {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      padding: 1rem 1.5rem;
      cursor: pointer;
      transition: background 0.15s;
      border-bottom: 1px solid #f1f5f9;
    }
    .notification-item:hover {
      background: #f8fafc;
    }
    .notification-item.unread {
      background: #f5f3ff;
    }
    .notification-item.unread:hover {
      background: #ede9fe;
    }
    .notification-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #6366f1;
      margin-top: 6px;
      flex-shrink: 0;
    }
    .notification-content {
      flex: 1;
      min-width: 0;
    }
    .notification-message {
      margin: 0 0 0.25rem;
      font-size: 0.9rem;
      color: #1e293b;
      line-height: 1.5;
    }
    .notification-time {
      font-size: 0.75rem;
      color: #94a3b8;
    }
    @media (max-width: 480px) {
      .panel { width: 100%; }
    }

    /* Modal de detalle de notificación */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.4);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    .modal-box {
      position: relative;
      background: white;
      border-radius: 16px;
      padding: 2rem 1.75rem 1.75rem;
      max-width: 420px;
      width: 100%;
      box-shadow: 0 20px 60px rgba(0,0,0,0.25);
      animation: popModal 0.2s ease;
    }
    @keyframes popModal {
      from { transform: scale(0.95); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    .modal-close {
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: none;
      background: #f1f5f9;
      color: #64748b;
      cursor: pointer;
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .modal-close:hover {
      background: #e2e8f0;
      color: #1e293b;
    }
    .modal-message {
      margin: 0.5rem 0 0.75rem;
      font-size: 1rem;
      line-height: 1.6;
      color: #1e293b;
      white-space: pre-wrap;
    }
    .modal-time {
      display: block;
      font-size: 0.75rem;
      color: #94a3b8;
      margin-bottom: 1.5rem;
    }
    .modal-accept-btn {
      width: 100%;
      padding: 0.75rem;
      border-radius: 10px;
      border: none;
      background: #6366f1;
      color: white;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s;
    }
    .modal-accept-btn:hover {
      background: #4f46e5;
    }
  `]
})
export class NotificationPanelComponent {
  private readonly notificationService = inject(NotificationService);

  isOpen = signal(false);
  notifications = this.notificationService.notifications;
  unreadCount = this.notificationService.unreadCount;
  loading = this.notificationService.loading;
  selectedNotification = signal<Notification | null>(null);
  close = output<void>();

  open(): void {
    this.isOpen.set(true);
    this.notificationService.loadNotifications();
  }

  onClose(): void {
    this.isOpen.set(false);
    this.close.emit();
  }

  onNotificationClick(notification: Notification): void {
    // En vez de marcar como leída de inmediato, mostramos el popup con el
    // mensaje completo. El estado solo cambia cuando el usuario confirma
    // con el botón "Aceptar" (acceptNotification).
    this.selectedNotification.set(notification);
  }

  acceptNotification(): void {
    const notification = this.selectedNotification();
    if (!notification) {
      return;
    }
    if (!notification.isRead) {
      this.notificationService.markAsRead(notification.id);
    }
    this.selectedNotification.set(null);
  }

  closeModal(): void {
    this.selectedNotification.set(null);
  }

  markAllRead(): void {
    this.notificationService.markAllAsRead();
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Ahora mismo';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    if (diffHours < 24) return `Hace ${diffHours} h`;
    if (diffDays < 7) return `Hace ${diffDays} días`;
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  }
}
