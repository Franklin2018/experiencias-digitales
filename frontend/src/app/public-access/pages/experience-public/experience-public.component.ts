import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-experience-public',
  standalone: true,
  template: `
    <div class="experience-public">
      <div class="container">
        <h1>Experiencia</h1>
        <p *ngIf="slug">Slug: {{ slug }}</p>
        <p class="placeholder">Aquí se mostrará la experiencia pública del destinatario</p>
      </div>
    </div>
  `,
  styles: [`
    .experience-public {
      min-height: 100vh;
      padding: 2rem 0;
    }
    h1 {
      font-size: 2rem;
      margin-bottom: 1rem;
    }
    .placeholder {
      color: var(--color-text-muted);
      margin-top: 2rem;
    }
  `]
})
export class ExperiencePublicComponent implements OnInit {
  slug: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.slug = this.route.snapshot.paramMap.get('slug');
  }
}
