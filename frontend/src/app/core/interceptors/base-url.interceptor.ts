import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '@env/environment';

export const baseUrlInterceptor: HttpInterceptorFn = (req, next) => {
  const apiUrl = environment.apiUrl;

  if (!req.url.startsWith('http')) {
    req = req.clone({
      url: `${apiUrl}${req.url}`,
      withCredentials: true
    });
  }

  return next(req);
};
