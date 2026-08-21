import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SenderService } from '../../services/sender.service';

@Component({
  selector: 'app-sender-config',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <h1>👤 Mi Perfil</h1>
      <p class="subtitle">Configura tu información personal</p>
    </div>

    <div class="card">
      <div *ngIf="error()" class="alert alert-error">
        {{ error() }}
      </div>

      <div *ngIf="successMessage" class="alert alert-success">
        {{ successMessage }}
      </div>

      <form (ngSubmit)="onSubmit()" class="form">
        <div class="form-group">
          <label for="name">Nombre completo *</label>
          <input
            id="name"
            type="text"
            [(ngModel)]="formData.name"
            name="name"
            required
            placeholder="Ej: Juan Pérez"
            class="form-control"
          />
        </div>

        <div class="form-group">
          <label for="email">Correo electrónico</label>
          <input
            id="email"
            type="email"
            [(ngModel)]="formData.email"
            name="email"
            placeholder="Ej: juan@email.com"
            class="form-control"
          />
          <small class="form-text">Puedes cambiar tu correo electrónico si lo deseas</small>
        </div>

        <div class="form-group">
          <label for="phone">Teléfono</label>
          <input
            id="phone"
            type="tel"
            [(ngModel)]="formData.phone"
            name="phone"
            placeholder="Ej: +56912345678"
            class="form-control"
          />
        </div>

        <div class="form-group">
          <label for="whatsapp">Número de WhatsApp</label>
          <input
            id="whatsapp"
            type="tel"
            [(ngModel)]="formData.whatsappNumber"
            name="whatsappNumber"
            placeholder="Ej: +56912345678"
            class="form-control"
          />
          <small class="form-text">Usado para notificaciones futuras</small>
        </div>

        <div class="form-actions">
          <button
            type="submit"
            [disabled]="loading() || !formData.name"
            class="btn btn-primary">
            <span *ngIf="loading()">Guardando...</span>
            <span *ngIf="!loading()">💾 Guardar Cambios</span>
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 2rem; }
    .page-header h1 { font-size: 1.875rem; font-weight: 700; color: var(--color-text); margin-bottom: 0.5rem; }
    .subtitle { color: var(--color-text-muted); }
    .card { background: white; border-radius: var(--radius-lg); padding: 2rem; box-shadow: var(--shadow-sm); max-width: 600px; }
    .form { display: flex; flex-direction: column; gap: 1.25rem; }
    .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
    .form-group label { font-weight: 600; color: var(--color-text); font-size: 0.875rem; }
    .form-control { padding: 0.75rem 1rem; border: 1.5px solid var(--color-border); border-radius: var(--radius-md); font-size: 1rem; transition: border-color 0.2s; }
    .form-control:focus { outline: none; border-color: var(--color-primary); }
    .form-text { color: var(--color-text-muted); font-size: 0.8rem; }
    .form-actions { margin-top: 1rem; }
    .btn { padding: 0.75rem 1.5rem; border-radius: var(--radius-md); font-weight: 600; cursor: pointer; border: none; font-size: 1rem; transition: all 0.2s; }
    .btn-primary { background: var(--color-primary); color: white; }
    .btn-primary:hover { background: var(--color-primary-dark); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .alert { padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1rem; }
    .alert-error { background: #fef2f2; color: var(--color-error); border: 1px solid #fecaca; }
    .alert-success { background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0; }
  `]
})
export class SenderConfigComponent implements OnInit {
  private readonly senderService = inject(SenderService);

  loading = this.senderService.loading;
  error = this.senderService.error;

  formData = {
    name: '',
    email: '',
    phone: '',
    whatsappNumber: '',
  };

  successMessage: string | null = null;

  ngOnInit(): void {
    // Cargar perfil y prellenar formulario vía subscribe explícito
    this.senderService.loadMyProfile().subscribe({
      next: (response) => {
        const sender = response.data;
        this.formData = {
          name: sender.name,
          email: sender.email || '',
          phone: sender.phone || '',
          whatsappNumber: sender.whatsappNumber || '',
        };
      },
      error: () => {
        // El error ya se maneja en el servicio (signal error)
      },
    });
  }

  onSubmit(): void {
    if (!this.formData.name.trim()) {
      return;
    }

    const data = {
      name: this.formData.name,
      email: this.formData.email || undefined,
      phone: this.formData.phone || undefined,
      whatsappNumber: this.formData.whatsappNumber || undefined,
    };

    this.senderService.updateMyProfile(data).subscribe({
      next: () => {
        this.successMessage = 'Perfil actualizado exitosamente';
        setTimeout(() => (this.successMessage = null), 3000);
      },
      error: () => {
        // El error ya se maneja en el servicio (signal error)
      },
    });
  }
}
