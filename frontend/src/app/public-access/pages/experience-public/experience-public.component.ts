import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ExperienceService } from '../../../experiences/services/experience.service';

@Component({
  selector: 'app-experience-public',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Cargando -->
    <div class="public-page" *ngIf="service.loading()">
      <div class="card loading-card">
        <div class="spinner"></div>
        <p>Cargando experiencia...</p>
      </div>
    </div>

    <!-- Error / No encontrado -->
    <div class="public-page" *ngIf="!service.loading() && !experience()">
      <div class="card not-found-card">
        <span class="icon">🔍</span>
        <h2>Experiencia no encontrada</h2>
        <p>El enlace que seguiste no corresponde a ninguna experiencia activa.</p>
        <a routerLink="/" class="btn-primary">Volver al inicio</a>
      </div>
    </div>

    <!-- Experiencia encontrada -->
    <div class="public-page" *ngIf="!service.loading() && experience()">
      <div class="card experience-card">
        <!-- Badge de estado -->
        <div class="status-badge" *ngIf="experience()!.status !== 'open'" [class]="experience()!.status">
          {{ statusLabel(experience()!.status) }}
        </div>

        <div class="header">
          <h1>{{ experience()!.name }}</h1>
          <p class="description" *ngIf="experience()!.description">
            {{ experience()!.description }}
          </p>
        </div>

        <!-- Participantes con corazón centrado -->
        <div class="participants">
          <div class="participant from" *ngIf="experience()!.sender">
            <span class="label">De</span>
            <span class="name">{{ experience()!.sender!.name }}</span>
            <span class="detail" *ngIf="experience()!.sender!.email">{{ experience()!.sender!.email }}</span>
          </div>

          <div class="divider" *ngIf="experience()!.sender && recipient()">❤️</div>

          <div class="participant to" *ngIf="recipient()">
            <span class="label">Para</span>
            <span class="name">{{ recipient()!.name }}</span>
            <span class="detail" *ngIf="recipient()!.email">{{ recipient()!.email }}</span>
          </div>
        </div>

        <div class="event-date" *ngIf="experience()!.eventDate">
          <span class="icon">📅</span>
          <span>{{ experience()!.eventDate | date:'longDate':'':'es' }}</span>
        </div>

        <div class="contents-soon" *ngIf="experience()!.status === 'ready' || experience()!.status === 'open'">
          <p>✨ Esta experiencia está lista para ser descubierta.</p>
          <small>Escanea el código QR para comenzar el recorrido.</small>
        </div>

        <div class="contents-soon" *ngIf="experience()!.status === 'draft'">
          <p>🛠️ Esta experiencia aún está en preparación.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .public-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem 1rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .card {
      background: white;
      border-radius: 20px;
      padding: 3rem 2.5rem;
      max-width: 600px;
      width: 100%;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      text-align: center;
      position: relative;
    }

    /* Loading */
    .spinner {
      width: 48px; height: 48px;
      margin: 0 auto 1.5rem;
      border: 4px solid #e5e7eb;
      border-top-color: #764ba2;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* Not found */
    .not-found-card .icon { font-size: 4rem; display: block; margin-bottom: 1rem; }
    .not-found-card h2 { color: #374151; margin-bottom: 0.5rem; }
    .not-found-card p { color: #6b7280; margin-bottom: 1.5rem; }
    .btn-primary {
      display: inline-block;
      padding: 0.875rem 2rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-decoration: none;
      border-radius: 10px;
      font-weight: 600;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4); }

    /* Status badge */
    .status-badge {
      display: inline-block;
      padding: 0.35rem 0.9rem;
      border-radius: 20px;
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 1rem;
    }
    .status-badge.draft { background: #fef3c7; color: #92400e; }
    .status-badge.ready { background: #dbeafe; color: #1e40af; }
    .status-badge.open { background: #d1fae5; color: #065f46; }
    .status-badge.finished { background: #f3f4f6; color: #4b5563; }

    /* Header */
    .header { margin-bottom: 2rem; }
    .header h1 {
      font-size: 2.25rem;
      color: #1f2937;
      margin-bottom: 0.75rem;
      line-height: 1.2;
      word-break: break-word;
    }
    .header .description {
      color: #6b7280;
      font-size: 1.1rem;
      line-height: 1.6;
    }

    /* ===== Participantes con GRID para alineación perfecta ===== */
    .participants {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: start;
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .participant {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.25rem;
    }
    .participant.from { text-align: right; align-items: flex-end; }
    .participant.to { text-align: left; align-items: flex-start; }
    .participant .label {
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #9ca3af;
      font-weight: 600;
    }
    .participant .name {
      font-size: 1.15rem;
      font-weight: 700;
      color: #374151;
      word-break: break-word;
    }
    .participant .detail {
      font-size: 0.85rem;
      color: #9ca3af;
    }
    .divider {
      font-size: 1.5rem;
      opacity: 0.6;
      align-self: center;
      padding-top: 1.2rem; /* Alinea con los nombres */
    }

    /* Event date */
    .event-date {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: #f3f4f6;
      padding: 0.6rem 1.25rem;
      border-radius: 10px;
      color: #4b5563;
      font-weight: 500;
      margin-bottom: 1.5rem;
    }

    /* Contents soon */
    .contents-soon {
      margin-top: 1.5rem;
      padding: 1.25rem;
      background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
      border-radius: 12px;
      color: #92400e;
    }
    .contents-soon p { margin: 0; font-weight: 600; }
    .contents-soon small { display: block; margin-top: 0.25rem; opacity: 0.8; }

    /* ===== RESPONSIVE ===== */
    @media (max-width: 640px) {
      .public-page { padding: 1rem; }
      .card { padding: 2rem 1.25rem; border-radius: 16px; }
      .header h1 { font-size: 1.5rem; }
      .header .description { font-size: 0.95rem; }

      /* FIX: corazón visible en móvil, apilado verticalmente */
      .participants {
        grid-template-columns: 1fr;
        gap: 0.5rem;
      }
      .participant.from { text-align: center; align-items: center; }
      .participant.to { text-align: center; align-items: center; }
      .divider {
        padding-top: 0;
        font-size: 1.25rem;
        justify-self: center;
      }
      .participant .name { font-size: 1.05rem; }

      .status-badge { font-size: 0.65rem; padding: 0.25rem 0.6rem; }
    }

    @media (max-width: 380px) {
      .card { padding: 1.5rem 1rem; }
      .header h1 { font-size: 1.3rem; }
    }
  `]
})
export class ExperiencePublicComponent implements OnInit {
  private route = inject(ActivatedRoute);
  protected service = inject(ExperienceService);

  experience = this.service.currentExperience;

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.service.getBySlug(slug).subscribe({
        error: () => this.service.currentExperience.set(null)
      });
    }
  }

  recipient() {
    const exp = this.experience();
    if (!exp?.experienceRecipients || exp.experienceRecipients.length === 0) return null;
    return exp.experienceRecipients[0].recipient || null;
  }

  statusLabel(status: string): string {
    const labels: Record<string, string> = {
      draft: 'Borrador',
      ready: 'Lista',
      open: 'Abierta',
      finished: 'Finalizada'
    };
    return labels[status] || status;
  }
}
