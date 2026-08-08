/* import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ExperienceService } from '../../../experiences/services/experience.service';

@Component({
  selector: 'app-experience-public',
  standalone: true,
  imports: [CommonModule, RouterModule],
template:  `
  <!-- Cargando --> 
  <div class="public-page" *ngIf="service.loading()"> 
    <div class="card loading-card"> <div class="spinner"></div> 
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
        <div class="hero-icon">🎁</div>
        <div class="header"> 
          <h1>{{ experience()!.name }}</h1> 
          <p class="description" *ngIf="experience()!.description"> {{ experience()!.description }} </p>
        </div> 
        <!-- Participantes con corazón centrado --> 
        <div class="participants"> 
          <div class="participant from" *ngIf="experience()!.sender"> 
            <span class="label">De</span> <span class="name">{{ experience()!.sender!.name }}</span> 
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
  styleUrl: './experience-public.component.css'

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
 */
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

    <!-- 🛠️ BORRADOR: Info normal -->
    <div class="public-page" *ngIf="!service.loading() && experience() && experience()!.status === 'draft'">
      <div class="card experience-card">
        <div class="status-badge draft">{{ statusLabel(experience()!.status) }}</div>
        <div class="hero-icon">🎁</div>
        <div class="header">
          <h1>{{ experience()!.name }}</h1>
          <p class="description" *ngIf="experience()!.description">{{ experience()!.description }}</p>
        </div>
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
        <div class="contents-soon">
          <p>🛠️ Esta experiencia aún está en preparación.</p>
        </div>
      </div>
    </div>

    <!-- ✅ PUBLICADA: Bienvenida animada -->
    <div class="public-page" *ngIf="!service.loading() && experience() && experience()!.status !== 'draft'">
      <div class="card welcome-card">
        <div class="welcome-icon">🎁</div>
        <div class="welcome-header">
          <h1>{{ experience()!.name }}</h1>
          <p class="welcome-description" *ngIf="experience()!.description">{{ experience()!.description }}</p>
        </div>

        <div class="welcome-participants" *ngIf="experience()!.sender || recipient()">
          <div class="wp-item" *ngIf="experience()!.sender">
            <span class="wp-label">De</span>
            <span class="wp-name">{{ experience()!.sender!.name }}</span>
          </div>
          <div class="wp-heart" *ngIf="experience()!.sender && recipient()">❤️</div>
          <div class="wp-item" *ngIf="recipient()">
            <span class="wp-label">Para</span>
            <span class="wp-name">{{ recipient()!.name }}</span>
          </div>
        </div>

        <div class="welcome-date" *ngIf="experience()!.eventDate">
          <span>📅</span>
          <span>{{ experience()!.eventDate | date:'longDate':'':'es' }}</span>
        </div>

        <a [routerLink]="['/x', experience()!.slug, 'public']" class="btn-primary btn-large">
          Comenzar experiencia ✨
        </a>
      </div>
    </div>
  `,
  styleUrl: './experience-public.component.css'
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
