import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <div class="not-found-content">
        <div class="not-found-illustration">
          <span class="ghost">👻</span>
          <div class="shadow"></div>
        </div>
        <h1>404</h1>
        <h2>¡Ups! Página no encontrada</h2>
        <p>La página que buscas se ha perdido en el ciberespacio.<br>Pero no te preocupes, siempre puedes volver al inicio.</p>
        <div class="not-found-actions">
          <a routerLink="/" class="btn btn-primary">🏠 Volver al inicio</a>
          <a routerLink="/panel/experiences" class="btn btn-secondary">🎁 Ir al panel</a>
        </div>
      </div>
      <div class="not-found-bg">
        <span class="bg-icon" style="top:10%;left:10%;animation-delay:0s">🎈</span>
        <span class="bg-icon" style="top:20%;right:15%;animation-delay:1s">⭐</span>
        <span class="bg-icon" style="top:60%;left:8%;animation-delay:2s">🌙</span>
        <span class="bg-icon" style="top:70%;right:10%;animation-delay:0.5s">💫</span>
        <span class="bg-icon" style="top:40%;left:85%;animation-delay:1.5s">🎁</span>
      </div>
    </div>
  `,
  styles: [`
    .not-found {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 50%, #ddd6fe 100%);
      position: relative;
      overflow: hidden;
      padding: 2rem;
    }
    .not-found-content {
      text-align: center;
      position: relative;
      z-index: 1;
      max-width: 480px;
      animation: fadeInUp 0.6s ease;
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .not-found-illustration {
      margin-bottom: 1.5rem;
      position: relative;
      display: inline-block;
    }
    .ghost {
      font-size: 6rem;
      display: block;
      animation: floatGhost 3s ease-in-out infinite;
      filter: drop-shadow(0 10px 20px rgba(139, 92, 246, 0.2));
    }
    @keyframes floatGhost {
      0%, 100% { transform: translateY(0) rotate(-3deg); }
      50% { transform: translateY(-20px) rotate(3deg); }
    }
    .shadow {
      width: 60px;
      height: 12px;
      background: rgba(139, 92, 246, 0.15);
      border-radius: 50%;
      margin: 0.5rem auto 0;
      animation: shadowPulse 3s ease-in-out infinite;
    }
    @keyframes shadowPulse {
      0%, 100% { transform: scale(1); opacity: 0.15; }
      50% { transform: scale(0.8); opacity: 0.08; }
    }
    h1 {
      font-size: 7rem;
      font-weight: 800;
      color: #6366f1;
      margin: 0 0 0.25rem;
      line-height: 1;
      background: linear-gradient(135deg, #6366f1, #ec4899);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    h2 {
      font-size: 1.5rem;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 0.75rem;
    }
    p {
      font-size: 1.05rem;
      color: #64748b;
      margin: 0 0 2rem;
      line-height: 1.7;
    }
    .not-found-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.875rem 1.75rem;
      border-radius: 14px;
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s;
      border: none;
    }
    .btn-primary {
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: white;
      box-shadow: 0 4px 14px rgba(99, 102, 241, 0.3);
    }
    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(99, 102, 241, 0.4);
    }
    .btn-secondary {
      background: white;
      color: #374151;
      border: 1px solid #e2e8f0;
    }
    .btn-secondary:hover {
      background: #f8fafc;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    }
    /* Background floating icons */
    .not-found-bg {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 0;
    }
    .bg-icon {
      position: absolute;
      font-size: 2rem;
      opacity: 0.15;
      animation: floatBg 6s ease-in-out infinite;
    }
    @keyframes floatBg {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      33% { transform: translateY(-15px) rotate(5deg); }
      66% { transform: translateY(10px) rotate(-5deg); }
    }
    @media (max-width: 480px) {
      h1 { font-size: 5rem; }
      h2 { font-size: 1.25rem; }
      .ghost { font-size: 4.5rem; }
      .not-found-actions { flex-direction: column; }
      .btn { width: 100%; }
    }
  `]
})
export class NotFoundComponent {}
