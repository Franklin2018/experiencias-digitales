import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <div class="not-found-content">
        <h1>404</h1>
        <p>Página no encontrada</p>
        <a routerLink="/" class="btn btn-primary">Volver al inicio</a>
      </div>
    </div>
  `,
  styles: [`
    .not-found { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--color-background); }
    .not-found-content { text-align: center; }
    .not-found-content h1 { font-size: 6rem; font-weight: 800; color: var(--color-primary); margin-bottom: 0.5rem; }
    .not-found-content p { font-size: 1.25rem; color: var(--color-text-muted); margin-bottom: 2rem; }
    .btn { padding: 0.75rem 1.5rem; border-radius: var(--radius-md); font-weight: 600; cursor: pointer; border: none; text-decoration: none; display: inline-block; }
    .btn-primary { background: var(--color-primary); color: white; }
  `]
})
export class NotFoundComponent {}
