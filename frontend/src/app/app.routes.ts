import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./public-access/pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./auth/pages/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'panel',
    loadComponent: () => import('./core/layouts/panel-layout/panel-layout.component').then(m => m.PanelLayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'experiences', pathMatch: 'full' },
      { path: 'experiences', loadComponent: () => import('./experiences/pages/experience-list/experience-list.component').then(m => m.ExperienceListComponent) },
      { path: 'experiences/new', loadComponent: () => import('./experiences/pages/experience-form/experience-form.component').then(m => m.ExperienceFormComponent) },
      { path: 'experiences/:id', loadComponent: () => import('./experiences/pages/experience-form/experience-form.component').then(m => m.ExperienceFormComponent) },
      { path: 'experiences/:id/contents', loadComponent: () => import('./contents/pages/content-manager/content-manager.component').then(m => m.ContentManagerComponent) },
      { path: 'experiences/:id/contents/:contentId/challenges', loadComponent: () => import('./challenges/pages/challenge-builder/challenge-builder.component').then(m => m.ChallengeBuilderComponent) },
      { path: 'sender', loadComponent: () => import('./senders/pages/sender-config/sender-config.component').then(m => m.SenderConfigComponent) },
      { path: 'recipient', loadComponent: () => import('./recipients/pages/recipient-config/recipient-config.component').then(m => m.RecipientConfigComponent) },
    ]
  },
  // CRÍTICO: Ruta de administración activa con lazy loading
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./core/layouts/panel-layout/panel-layout.component').then(m => m.PanelLayoutComponent),
    children: [
      { path: '', redirectTo: 'users', pathMatch: 'full' },
      { path: 'users', loadComponent: () => import('./admin/pages/user-administration/user-administration.component').then(m => m.UserAdministrationComponent) }
    ]
  },
  {
    path: 'x/:slug',
    loadComponent: () => import('./public-access/pages/experience-public/experience-public.component').then(m => m.ExperiencePublicComponent)
  },
  {
    path: 'x/:slug/public',
    loadComponent: () => import('./public-access/pages/experience-view/experience-view.component').then(m => m.ExperienceViewComponent)
  },
  {
    path: 'share/:shareSlug',
    loadComponent: () => import('./public-access/pages/share-view/share-view.component').then(m => m.ShareViewComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./shared/components/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
