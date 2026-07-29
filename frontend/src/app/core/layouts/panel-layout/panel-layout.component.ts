import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-panel-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="panel-container">
      <aside class="sidebar">
        <div class="sidebar-header">
          <h2>✨ Panel</h2>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/panel/experiences" routerLinkActive="active" class="nav-link">
            🎁 Experiencias
          </a>
          <a routerLink="/panel/sender" routerLinkActive="active" class="nav-link">
            👤 Mi Perfil
          </a>
          <a routerLink="/panel/recipient" routerLinkActive="active" class="nav-link">
            💌 Destinatario
          </a>
        </nav>
      </aside>
      <main class="panel-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .panel-container {
      display: flex;
      min-height: 100vh;
    }
    .sidebar {
      width: 260px;
      background: linear-gradient(180deg, #6366f1 0%, #4f46e5 100%);
      color: white;
      padding: 1.5rem 1rem;
      position: fixed;
      height: 100vh;
      left: 0;
      top: 0;
    }
    .sidebar-header h2 {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid rgba(255,255,255,0.2);
    }
    .sidebar-nav {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .nav-link {
      display: block;
      padding: 0.875rem 1rem;
      border-radius: var(--radius-md);
      color: rgba(255,255,255,0.9);
      text-decoration: none;
      font-weight: 500;
      transition: all 0.2s;
    }
    .nav-link:hover {
      background: rgba(255,255,255,0.15);
      color: white;
    }
    .nav-link.active {
      background: rgba(255,255,255,0.25);
      color: white;
    }
    .panel-content {
      flex: 1;
      margin-left: 260px;
      padding: 2rem;
      background: var(--color-background);
      min-height: 100vh;
    }
    @media (max-width: 768px) {
      .sidebar {
        width: 100%;
        position: relative;
        height: auto;
      }
      .panel-container {
        flex-direction: column;
      }
      .panel-content {
        margin-left: 0;
      }
    }
  `]
})
export class PanelLayoutComponent {}
