import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home-container">
      <div class="hero">
        <h1>✨ Experiencias Digitales</h1>
        <p class="hero-subtitle">Crea momentos inolvidables para personas especiales</p>
        <a routerLink="/panel" class="btn btn-primary btn-lg">Comenzar a Crear</a>
      </div>
      <div class="features">
        <div class="feature">
          <div class="feature-icon">📝</div>
          <h3>Carta Digital</h3>
          <p>Escribe una carta manuscrita digitalizada</p>
        </div>
        <div class="feature">
          <div class="feature-icon">🎬</div>
          <h3>Video Personalizado</h3>
          <p>Comparte un video con mensajes especiales</p>
        </div>
        <div class="feature">
          <div class="feature-icon">🏆</div>
          <h3>Reconocimiento</h3>
          <p>Crea un reconocimiento único y memorable</p>
        </div>
        <div class="feature">
          <div class="feature-icon">⏳</div>
          <h3>Cápsula del Tiempo</h3>
          <p>Desbloquea contenido con retos y desafíos</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container { min-height: 100vh; }
    .hero { text-align: center; padding: 6rem 2rem; background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%); color: white; }
    .hero h1 { font-size: 3rem; font-weight: 800; margin-bottom: 1rem; }
    .hero-subtitle { font-size: 1.25rem; opacity: 0.9; margin-bottom: 2rem; }
    .btn { padding: 0.75rem 1.5rem; border-radius: var(--radius-md); font-weight: 600; cursor: pointer; border: none; text-decoration: none; display: inline-block; }
    .btn-primary { background: white; color: var(--color-primary); }
    .btn-lg { padding: 1rem 2rem; font-size: 1.125rem; }
    .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; padding: 4rem 2rem; max-width: 1200px; margin: 0 auto; }
    .feature { text-align: center; padding: 2rem; background: white; border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); }
    .feature-icon { font-size: 3rem; margin-bottom: 1rem; }
    .feature h3 { font-size: 1.25rem; font-weight: 700; color: var(--color-text); margin-bottom: 0.5rem; }
    .feature p { color: var(--color-text-muted); }
  `]
})
export class HomeComponent {}
