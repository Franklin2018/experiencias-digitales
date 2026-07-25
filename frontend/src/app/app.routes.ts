import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./public-access/pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'panel',
    loadChildren: () => import('./experiences/experiences.routes').then(m => m.experiencesRoutes)
  },
  {
    path: ':slug',
    loadComponent: () => import('./public-access/pages/experience-public/experience-public.component').then(m => m.ExperiencePublicComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./shared/components/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
