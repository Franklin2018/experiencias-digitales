import { Component, signal, viewChild, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NotificationBadgeComponent } from '../../../notifications/components/notification-badge/notification-badge.component';
import { NotificationPanelComponent } from '../../../notifications/components/notification-panel/notification-panel.component';
import { ToastComponent } from '@shared/components/toast/toast.component';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-panel-layout',
  standalone: true,
  imports: [RouterOutlet, 
            RouterLink, 
            RouterLinkActive, 
            CommonModule, 
            NotificationBadgeComponent, 
            NotificationPanelComponent,
            ToastComponent,
          ],
  template: `
    <div class="panel-container">
      <div class="mobile-overlay" *ngIf="sidebarOpen()" (click)="toggleSidebar()"></div>

      <aside class="sidebar" [class.open]="sidebarOpen()">
        <div class="sidebar-header">
          <h2>✨ Panel</h2>
          <button class="sidebar-close" (click)="toggleSidebar()" *ngIf="sidebarOpen()">✕</button>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/panel/experiences" routerLinkActive="active" class="nav-link" (click)="closeSidebarOnMobile()">
            🎁 Experiencias
          </a>
          <a routerLink="/panel/sender" routerLinkActive="active" class="nav-link" (click)="closeSidebarOnMobile()">
            👤 Mi Perfil
          </a>
          <a routerLink="/panel/recipient" routerLinkActive="active" class="nav-link" (click)="closeSidebarOnMobile()">
            💌 Destinatario
          </a>
          
          <!-- CRÍTICO: Link de administración SOLO para admins -->
          <a *ngIf="authService.isAdmin()" routerLink="/admin/users" routerLinkActive="active" class="nav-link" (click)="closeSidebarOnMobile()">
            ⚙️ Administración
          </a>
        </nav>
      </aside>

      <main class="panel-content">
        <header class="panel-topbar">
          <button class="hamburger" (click)="toggleSidebar()" *ngIf="isMobile()">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <div class="topbar-spacer"></div>

          <div class="user-menu" *ngIf="authService.currentSender() as sender">
            <span class="user-name">{{ sender.name }}</span>
            <button class="logout-btn" (click)="logout()" title="Cerrar sesión">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
            </button>
          </div>

          <app-notification-badge (togglePanel)="toggleNotifications()" />
        </header>
        <div class="panel-body">
          <router-outlet></router-outlet>
        </div>
      </main>
      <app-toast />
    </div>

    <app-notification-panel #notificationPanel (close)="closeNotifications()" />
  `,
 styles: [`
  .panel-container {
    display: flex;
    min-height: 100vh;
  }

  .mobile-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.4);
    z-index: 99;
    animation: fadeIn 0.2s ease;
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
    z-index: 100;
    transition: transform 0.3s ease;
  }

  .sidebar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(255,255,255,0.2);
  }

  .sidebar-header h2 {
    font-size: 1.5rem;
    font-weight: 700;
    margin: 0;
  }

  .sidebar-close {
    display: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: none;
    background: rgba(255,255,255,0.2);
    color: white;
    cursor: pointer;
    font-size: 1rem;
    align-items: center;
    justify-content: center;
  }

  .sidebar-nav {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .nav-link {
    display: block;
    padding: 0.875rem 1rem;
    border-radius: 12px;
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
    background: var(--color-background);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .panel-topbar {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    padding: 1rem 2rem;
    background: white;
    border-bottom: 1px solid var(--color-border);
    position: sticky;
    top: 0;
    z-index: 50;
    gap: 1rem;
  }

  .hamburger {
    display: none;
    width: 40px;
    height: 40px;
    border-radius: 10px;
    border: none;
    background: #f1f5f9;
    color: #4b5563;
    cursor: pointer;
    align-items: center;
    justify-content: center;
  }

  .hamburger:hover {
    background: #e2e8f0;
  }

  .topbar-spacer {
    flex: 1;
  }

  .panel-body {
    flex: 1;
    padding: 2rem;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }

    to {
      opacity: 1;
    }
  }

  .user-menu {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .user-name {
    font-size: 0.875rem;
    font-weight: 600;
    color: #374151;
  }

  .logout-btn {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    border: 1px solid #e5e7eb;
    background: white;
    color: #6b7280;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
  }

  .logout-btn:hover {
    background: #fef2f2;
    color: #ef4444;
    border-color: #fecaca;
  }

  @media (max-width: 1024px) {
    .panel-body {
      padding: 1.5rem;
    }

    .panel-topbar {
      padding: 1rem 1.5rem;
    }
  }

  @media (max-width: 768px) {
    .sidebar {
      transform: translateX(-100%);
      z-index: 101;
    }

    .sidebar.open {
      transform: translateX(0);
    }

    .sidebar-close {
      display: flex;
    }

    .panel-content {
      margin-left: 0;
    }

    .panel-topbar {
      padding: 0.75rem 1rem;
      justify-content: space-between;
    }

    .hamburger {
      display: flex;
    }

    .panel-body {
      padding: 1.25rem;
    }

    .user-name {
      display: none;
    }
  }

  @media (max-width: 480px) {
    .panel-body {
      padding: 1rem;
    }
  }
`]
})
export class PanelLayoutComponent {
  private notificationPanelRef = viewChild<NotificationPanelComponent>('notificationPanel');
  notificationsOpen = signal(false);
  sidebarOpen = signal(false);
  isMobile = signal(window.innerWidth <= 768);

  readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  constructor() {
    window.addEventListener('resize', () => {
      this.isMobile.set(window.innerWidth <= 768);
      if (!this.isMobile()) {
        this.sidebarOpen.set(false);
      }
    });
  }

  toggleSidebar(): void {
    this.sidebarOpen.update(v => !v);
  }

  closeSidebarOnMobile(): void {
    if (this.isMobile()) {
      this.sidebarOpen.set(false);
    }
  }

  toggleNotifications(): void {
    const panel = this.notificationPanelRef();
    if (panel) {
      if (panel.isOpen()) {
        panel.onClose();
      } else {
        panel.open();
      }
    }
  }

  closeNotifications(): void {
    this.notificationsOpen.set(false);
  }

  logout(): void {
    this.closeNotifications();
    this.sidebarOpen.set(false);
    this.authService.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login'])
    });
  }
}