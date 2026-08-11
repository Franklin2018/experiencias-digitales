/* import { Component } from '@angular/core';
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
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="home-page">
      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-bg">
          <div class="orb orb-1"></div>
          <div class="orb orb-2"></div>
          <div class="orb orb-3"></div>
        </div>
        <div class="hero-content">
          <div class="hero-badge">✨ Nuevo</div>
          <h1 class="hero-title">
            Crea experiencias<br>
            <span class="gradient-text">digitales únicas</span>
          </h1>
          <p class="hero-subtitle">
            Diseña detalles memorables con cartas, videos, reconocimientos y cápsulas del tiempo.
            Todo accesible desde un simple código QR.
          </p>
          <div class="hero-actions">
            <a routerLink="/panel/experiences" class="btn btn-primary btn-lg">
              Crear experiencia
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a routerLink="/x/demo" class="btn btn-secondary btn-lg">Ver demo</a>
          </div>
          <div class="hero-stats">
            <div class="stat">
              <span class="stat-number">🎁</span>
              <span class="stat-label">Cartas digitales</span>
            </div>
            <div class="stat">
              <span class="stat-number">🎬</span>
              <span class="stat-label">Videos personalizados</span>
            </div>
            <div class="stat">
              <span class="stat-number">🏆</span>
              <span class="stat-label">Reconocimientos</span>
            </div>
            <div class="stat">
              <span class="stat-number">⏳</span>
              <span class="stat-label">Cápsulas del tiempo</span>
            </div>
          </div>
        </div>
      </section>

      <!-- How it works -->
      <section class="how-it-works">
        <div class="container">
          <h2 class="section-title">¿Cómo funciona?</h2>
          <div class="steps">
            <div class="step" style="animation-delay: 0.1s">
              <div class="step-number">1</div>
              <div class="step-icon">✍️</div>
              <h3>Crea tu experiencia</h3>
              <p>Configura los detalles, sube tus archivos y personaliza cada contenido.</p>
            </div>
            <div class="step" style="animation-delay: 0.2s">
              <div class="step-number">2</div>
              <div class="step-icon">🔗</div>
              <h3>Genera tu QR</h3>
              <p>Obtén un código QR único que lleva directamente a tu experiencia.</p>
            </div>
            <div class="step" style="animation-delay: 0.3s">
              <div class="step-number">3</div>
              <div class="step-icon">💝</div>
              <h3>Comparte el momento</h3>
              <p>La persona especial escanea el QR y descubre cada detalle con emoción.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="home-footer">
        <p>Hecho con 💜 para crear momentos inolvidables</p>
      </footer>
    </div>
  `,
  styles: [`
    .home-page {
      min-height: 100vh;
      background: #f8fafc;
    }

    /* Hero */
    .hero {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      overflow: hidden;
      background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 30%, #ddd6fe 100%);
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
    }
    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.5;
      animation: float 8s ease-in-out infinite;
    }
    .orb-1 {
      width: 400px; height: 400px;
      background: radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%);
      top: -100px; left: -100px;
    }
    .orb-2 {
      width: 350px; height: 350px;
      background: radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%);
      bottom: -80px; right: -80px;
      animation-delay: -3s;
    }
    .orb-3 {
      width: 300px; height: 300px;
      background: radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%);
      top: 50%; left: 60%;
      animation-delay: -5s;
    }
    @keyframes float {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33% { transform: translate(30px, -30px) scale(1.1); }
      66% { transform: translate(-20px, 20px) scale(0.95); }
    }
    .hero-content {
      position: relative;
      z-index: 1;
      text-align: center;
      max-width: 720px;
      animation: fadeInUp 0.8s ease;
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .hero-badge {
      display: inline-block;
      padding: 0.4rem 1rem;
      background: rgba(99,102,241,0.1);
      color: #6366f1;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 600;
      margin-bottom: 1.5rem;
      border: 1px solid rgba(99,102,241,0.2);
    }
    .hero-title {
      font-size: clamp(2.5rem, 6vw, 4rem);
      font-weight: 800;
      color: #1e293b;
      line-height: 1.1;
      margin: 0 0 1.25rem;
      letter-spacing: -0.02em;
    }
    .gradient-text {
      background: linear-gradient(135deg, #6366f1, #ec4899);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .hero-subtitle {
      font-size: clamp(1rem, 2.5vw, 1.25rem);
      color: #64748b;
      line-height: 1.7;
      margin: 0 0 2rem;
      max-width: 560px;
      margin-left: auto;
      margin-right: auto;
    }
    .hero-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
      margin-bottom: 3rem;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      border-radius: 14px;
      font-size: 1rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.25s;
      border: none;
    }
    .btn-lg {
      padding: 1rem 2rem;
      font-size: 1.05rem;
      border-radius: 16px;
    }
    .btn-primary {
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: white;
      box-shadow: 0 8px 24px rgba(99,102,241,0.35);
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 32px rgba(99,102,241,0.45);
    }
    .btn-secondary {
      background: white;
      color: #374151;
      border: 1px solid #e2e8f0;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
    }
    .btn-secondary:hover {
      background: #f8fafc;
      border-color: #cbd5e1;
      transform: translateY(-2px);
    }
    .hero-stats {
      display: flex;
      gap: 2rem;
      justify-content: center;
      flex-wrap: wrap;
    }
    .stat {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      padding: 1rem;
    }
    .stat-number {
      font-size: 2rem;
    }
    .stat-label {
      font-size: 0.85rem;
      color: #64748b;
      font-weight: 500;
    }

    /* How it works */
    .how-it-works {
      padding: 5rem 2rem;
      background: white;
    }
    .container {
      max-width: 1000px;
      margin: 0 auto;
    }
    .section-title {
      text-align: center;
      font-size: 2rem;
      font-weight: 700;
      color: #1e293b;
      margin-bottom: 3rem;
    }
    .steps {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2rem;
    }
    .step {
      text-align: center;
      padding: 2.5rem 1.5rem;
      background: #f8fafc;
      border-radius: 24px;
      border: 1px solid #f1f5f9;
      position: relative;
      animation: fadeInUp 0.6s ease both;
    }
    .step-number {
      position: absolute;
      top: -16px;
      left: 50%;
      transform: translateX(-50%);
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.9rem;
      font-weight: 700;
      box-shadow: 0 4px 12px rgba(99,102,241,0.3);
    }
    .step-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
      margin-top: 0.5rem;
    }
    .step h3 {
      font-size: 1.2rem;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 0.5rem;
    }
    .step p {
      color: #64748b;
      line-height: 1.6;
      margin: 0;
      font-size: 0.95rem;
    }

    /* Footer */
    .home-footer {
      text-align: center;
      padding: 2rem;
      background: #f8fafc;
      color: #94a3b8;
      font-size: 0.9rem;
      border-top: 1px solid #f1f5f9;
    }

    @media (max-width: 640px) {
      .hero { padding: 1.5rem; }
      .hero-actions { flex-direction: column; align-items: stretch; }
      .btn-lg { width: 100%; }
      .hero-stats { gap: 1rem; }
      .how-it-works { padding: 3rem 1rem; }
    }
  `]
})
export class HomeComponent {}
