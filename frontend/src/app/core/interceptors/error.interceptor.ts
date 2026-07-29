import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Solo registramos errores inesperados del servidor o de red.
      // Los 400/401/403/404/409 son errores de negocio y ya se manejan en los componentes/servicios.
      if (error.status === 0 || error.status >= 500) {
        console.error('HTTP Error:', error);
      }

      return throwError(() => error);
    })
  );
};
