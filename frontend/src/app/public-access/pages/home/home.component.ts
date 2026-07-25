import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home">
      <header class="hero">
        <div class="container">
          <h1>Experiencias Digitales</h1>
          <p>Crea experiencias únicas y memorables para personas especiales</p>
          <a routerLink="/panel" class="btn-primary">Comenzar a crear</a>
        </div>
      </header>

      <section class="features">
        <div class="container">
          <div class="feature-grid">
            <div class="feature-card">
              <h3>Carta Manuscrita</h3>
              <p>Digitaliza tus cartas más especiales</p>
            </div>
            <div class="feature-card">
              <h3>Video Personalizado</h3>
              <p>Comparte momentos inolvidables</p>
            </div>
            <div class="feature-card">
              <h3>Reconocimiento</h3>
              <p>Celebra logros de forma única</p>
            </div>
            <div class="feature-card">
              <h3>Cápsula del Tiempo</h3>
              <p>Desbloquea recuerdos con retos</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home {
      min-height: 100vh;
    }
    .hero {
      background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
      color: white;
      padding: 6rem 0;
      text-align: center;
    }
    .hero h1 {
      font-size: 3rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }
    .hero p {
      font-size: 1.25rem;
      opacity: 0.9;
      margin-bottom: 2rem;
    }
    .btn-primary {
      display: inline-block;
      padding: 0.875rem 2rem;
      background: white;
      color: var(--color-primary);
      text-decoration: none;
      border-radius: var(--radius-md);
      font-weight: 600;
      transition: transform 0.2s;
    }
    .btn-primary:hover {
      transform: translateY(-2px);
    }
    .features {
      padding: 4rem 0;
    }
    .feature-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
    }
    .feature-card {
      background: var(--color-surface);
      padding: 2rem;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-sm);
      text-align: center;
    }
    .feature-card h3 {
      font-size: 1.125rem;
      margin-bottom: 0.5rem;
      color: var(--color-text);
    }
    .feature-card p {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `]
})
export class HomeComponent {}
