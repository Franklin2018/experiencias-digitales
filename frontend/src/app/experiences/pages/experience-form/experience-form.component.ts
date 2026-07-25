import { Component } from '@angular/core';

@Component({
  selector: 'app-experience-form',
  standalone: true,
  template: `
    <div class="experience-form">
      <div class="container">
        <h1>Crear Experiencia</h1>
        <p class="placeholder">Aquí se mostrará el formulario para crear/editar una experiencia</p>
      </div>
    </div>
  `,
  styles: [`
    .experience-form {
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
export class ExperienceFormComponent {}
