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

  private pollingIntervalId: ReturnType<typeof setInterval> | null = null;

  constructor(private readonly http: HttpClient) {
    // Carga inicial al instanciar el servicio (primera sesión)
    this.loadNotifications();
    this.startPolling();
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
    this.stopPolling();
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

  /**
   * Revisa periódicamente si hay notificaciones nuevas sin necesidad de que
   * el usuario abra el panel o navegue. Solo actualiza el contador (no pisa
   * la lista completa), para no interrumpir al usuario si tiene el panel
   * abierto revisando algo.
   *
   * Nota: esto es un polling simple. Si en el futuro se agrega un canal en
   * tiempo real (WebSocket/SSE) para notificaciones, este método puede
   * reemplazarse por un listener de ese canal sin cambiar la interfaz
   * pública del servicio (unreadCount sigue siendo el signal a consumir).
   */
  private startPolling(intervalMs = 30000): void {
    this.stopPolling();
    this.pollingIntervalId = setInterval(() => this.refreshUnreadCount(), intervalMs);
  }

  private stopPolling(): void {
    if (this.pollingIntervalId !== null) {
      clearInterval(this.pollingIntervalId);
      this.pollingIntervalId = null;
    }
  }

  private refreshUnreadCount(): void {
    this.http
      .get<{ success: boolean; data: Notification[] }>(`${this.apiUrl}?isRead=false`)
      .subscribe({
        next: (response) => {
          this.unreadCount.set(response.data.length);
        },
        error: () => {
          // Falla silenciosa: un polling fallido no debe interrumpir al usuario.
          // El próximo intento (30s después) lo intentará de nuevo.
        },
      });
  }
}
