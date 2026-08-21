import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, throwError, of, map } from 'rxjs';
import { NotificationService } from '../../notifications/services/notification.service';
import {
  SenderAuth,
  SenderRole,
  SenderStatus,
  LoginRequest,
  LoginResponse,
  RefreshResponse,
  RegisterRequest,
  RegisterResponse,
  LogoutResponse
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = '/auth';

  // Token en memoria exclusiva. NUNCA localStorage.
  private accessToken: string | null = null;

  // Signals privadas
  private readonly _currentSender = signal<SenderAuth | null>(null);
  private readonly _isAuthenticated = signal<boolean>(false);
  private readonly _isAdmin = signal<boolean>(false);

  // Signals públicas de solo lectura
  readonly currentSender = this._currentSender.asReadonly();
  readonly isAuthenticated = this._isAuthenticated.asReadonly();
  readonly isAdmin = this._isAdmin.asReadonly();

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router,
    private readonly notificationService: NotificationService,
  ) {}

  login(credentials: LoginRequest): Observable<void> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        if (response.success && response.data.accessToken) {
          this.setAccessToken(response.data.accessToken);
          if (response.data.sender) {
            this.setSender(response.data.sender);
          } else {
            this.extractSenderFromToken(response.data.accessToken);
          }
          // Recargar notificaciones del nuevo usuario para que el badge
          // muestre el count correcto desde el inicio de la sesión.
          this.notificationService.loadNotifications();
        }
      }),
      map(() => void 0),
      catchError((error) => throwError(() => error))
    );
  }

  register(data: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(`${this.apiUrl}/register`, data);
  }

  logout(): Observable<void> {
    return this.http.post<LogoutResponse>(`${this.apiUrl}/logout`, {}).pipe(
      tap(() => this.clearSession()),
      map(() => void 0),
      catchError((error) => {
        this.clearSession();
        return throwError(() => error);
      })
    );
  }

  refreshToken(): Observable<string> {
    return this.http.post<RefreshResponse>(`${this.apiUrl}/refresh`, {}).pipe(
      tap((response) => {
        if (response.success && response.data.accessToken) {
          this.setAccessToken(response.data.accessToken);
          // CRÍTICO: extraer sender del JWT tras refresh para mantener isAdmin() activo
          this.extractSenderFromToken(response.data.accessToken);
        }
      }),
      map((response) => response.data.accessToken),
      catchError((error) => {
        this.clearSession();
        return throwError(() => error);
      })
    );
  }

  restoreSession(): Observable<boolean> {
    if (this.accessToken) {
      return of(true);
    }
    return this.refreshToken().pipe(
      map(() => true),
      catchError(() => of(false))
    );
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  clearSession(): void {
    this.accessToken = null;
    this._currentSender.set(null);
    this._isAuthenticated.set(false);
    this._isAdmin.set(false);
    // Limpiar notificaciones para que el siguiente usuario no vea
    // datos residuales del usuario anterior.
    this.notificationService.clear();
  }

  private setAccessToken(token: string): void {
    this.accessToken = token;
    this._isAuthenticated.set(true);
  }

  private setSender(sender: SenderAuth): void {
    this._currentSender.set(sender);
    this._isAdmin.set(sender.role === 'ADMIN');
  }

  /**
   * Decodifica el payload de un JWT con soporte completo para UTF-8.
   * Reemplaza atob() que rompe caracteres como é, ñ, ü, etc.
   */
  private decodeJwtPayload(token: string): any {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  }

  private extractSenderFromToken(token: string): void {
    try {
      const payload = this.decodeJwtPayload(token);
      const sender: SenderAuth = {
        id: payload.sub || '',
        name: payload.name || '',
        email: payload.email || '',
        role: (payload.role?.toString().toUpperCase() as SenderRole) || 'SENDER',
        status: (payload.status?.toString().toUpperCase() as SenderStatus) || 'ACTIVE'
      };
      this.setSender(sender);
    } catch {
      this._isAdmin.set(false);
    }
  }
}
