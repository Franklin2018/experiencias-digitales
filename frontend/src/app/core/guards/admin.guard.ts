import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../../auth/services/auth.service';
import { map, catchError, of } from 'rxjs';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const ensureAuth = () => {
    if (authService.isAuthenticated()) {
      return of(true);
    }
    return authService.restoreSession();
  };

  return ensureAuth().pipe(
    map((success) => {
      if (!success) {
        return router.createUrlTree(['/login']);
      }
      if (authService.isAdmin()) {
        return true;
      }
      return router.createUrlTree(['/panel']);
    }),
    catchError(() => {
      return of(router.createUrlTree(['/login']));
    })
  );
};