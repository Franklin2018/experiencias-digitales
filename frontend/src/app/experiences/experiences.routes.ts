import { Routes } from '@angular/router';

export const experiencesRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/experience-list/experience-list.component').then(m => m.ExperienceListComponent)
  },
  {
    path: 'new',
    loadComponent: () => import('./pages/experience-form/experience-form.component').then(m => m.ExperienceFormComponent)
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./pages/experience-form/experience-form.component').then(m => m.ExperienceFormComponent)
  }
];
