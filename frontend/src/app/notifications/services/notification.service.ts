import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Notification } from '../models/notification.model';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly apiUrl = `${environment.apiUrl}/notifications`;

  notifications = signal<Notification[]>([]);
  unreadCount = signal<number>(0);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private readonly http: HttpClient) {
    // Carga inicial al instanciar el servicio (primera sesión)
    this.loadNotifications();
  }

  /**
   * Limpia completamente el estado de notificaciones.
   * Debe llamarse en el logout para evitar que el siguiente usuario
   * vea datos residuales del anterior.
   */
  clear(): void {
    this.notifications.set([]);
    this.unreadCount.set(0);
    this.loading.set(false);
    this.error.set(null);
  }

  loadNotifications(experienceId?: string): void {
    this.loading.set(true);
    this.error.set(null);

    let url = this.apiUrl;
    if (experienceId) {
      url += `?experienceId=${experienceId}`;
    }

    this.http.get<{ success: boolean; data: Notification[] }>(url).subscribe({
      next: (response) => {
        this.notifications.set(response.data);
        this.updateUnreadCount();
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al cargar notificaciones');
        this.loading.set(false);
      },
    });
  }

  markAsRead(id: string): void {
    this.http.patch<{ success: boolean; data: Notification }>(`${this.apiUrl}/${id}/read`, {}).subscribe({
      next: () => {
        const updated = this.notifications().map((n) =>
          n.id === id ? { ...n, isRead: true } : n
        );
        this.notifications.set(updated);
        this.updateUnreadCount();
      },
      error: (err) => {
        console.error('Error al marcar notificación como leída:', err);
      },
    });
  }

  markAllAsRead(): void {
    const unread = this.notifications().filter((n) => !n.isRead);
    unread.forEach((n) => this.markAsRead(n.id));
  }

  private updateUnreadCount(): void {
    const count = this.notifications().filter((n) => !n.isRead).length;
    this.unreadCount.set(count);
  }
}
