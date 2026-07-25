import { Component } from '@angular/core';

@Component({
  selector: 'app-experience-list',
  standalone: true,
  template: `
    <div class="experience-list">
      <div class="container">
        <h1>Mis Experiencias</h1>
        <p class="placeholder">Aquí se mostrará la lista de experiencias del remitente</p>
      </div>
    </div>
  `,
  styles: [`
    .experience-list {
      padding: 2rem 0;
    }
    h1 {
      font-size: 2rem;
      margin-bottom: 1rem;
    }
    .placeholder {
      color: var(--color-text-muted);
    }
  `]
})
export class ExperienceListComponent {}
