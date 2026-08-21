import { HttpInterceptorFn, HttpErrorResponse, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, filter, switchMap, take, throwError } from 'rxjs';
import { AuthService } from '../../auth/services/auth.service';
import { ToastService } from '@shared/services/toast.service';

// Estado global para prevenir bucles de refresh concurrentes
let isRefreshing = false;
let refreshSubject = new BehaviorSubject<string | null>(null);

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const toastService = inject(ToastService);

  // No interceptar login, register ni refresh
  if (
    req.url.includes('/auth/login') ||
    req.url.includes('/auth/register') ||
    req.url.includes('/auth/refresh')
  ) {
    return next(req);
  }

  // Adjuntar access token si existe en memoria
  const token = authService.getAccessToken();
  let authReq = req;

  if (token) {
    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        return handle401Error(authReq, next, authService, router, toastService);
      }
      return throwError(() => error);
    })
  );
};

function handle401Error(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
  authService: AuthService,
  router: Router,
  toastService: ToastService
) {
  if (!isRefreshing) {
    isRefreshing = true;
    refreshSubject = new BehaviorSubject<string | null>(null);

    return authService.refreshToken().pipe(
      switchMap((newToken) => {
        isRefreshing = false;
        refreshSubject.next(newToken);

        const retryReq = req.clone({
          setHeaders: { Authorization: `Bearer ${newToken}` }
        });
        return next(retryReq);
      }),
      catchError((err) => {
        isRefreshing = false;
        refreshSubject.error(err); // Liberar peticiones en cola con error
        refreshSubject = new BehaviorSubject<string | null>(null); // Recrear para próxima sesión

        authService.clearSession();
        toastService.show('Tu sesión ha expirado. Inicia sesión nuevamente.', 'error');
        router.navigate(['/login']);
        return throwError(() => err);
      })
    );
  }

  // Refresh en curso: esperar resultado (éxito o error)
  return refreshSubject.pipe(
    filter((token) => token !== null),
    take(1),
    switchMap((newToken) => {
      const retryReq = req.clone({
        setHeaders: { Authorization: `Bearer ${newToken}` }
      });
      return next(retryReq);
    }),
    catchError((err) => {
      // El refresh falló mientras esta petición esperaba: dejarla morir limpiamente
      return throwError(() => err);
    })
  );
}
