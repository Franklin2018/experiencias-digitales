import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Sender, SenderService } from '../../services/sender.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-sender-config',
  standalone: true,
  imports: [CommonModule, FormsModule, ConfirmDialogComponent,],
  template: `
    <div class="page-header">
      <h1>👤 Configuración del Remitente</h1>
      <p class="subtitle">Configura tu información personal</p>
    </div>

    <div class="card">
      <div *ngIf="error()" class="alert alert-error">
        {{ error() }}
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

            <span *ngIf="!loading()">
              {{ editingSenderId ? '✏️ Actualizar Remitente' : '💾 Guardar Remitente' }}
            </span>

          </button>

          <button
            *ngIf="editingSenderId"
            type="button"
            class="btn btn-outline"
            (click)="resetForm()">

             ↩ Cancelar Edición

          </button>
        </div>
      </form>
    </div>

    <div *ngIf="senders().length > 0" class="card mt-2">
      <h3>Remitentes guardados</h3>
      <div class="list">
        <div *ngFor="let sender of senders()" class="list-item">
          <div class="list-item-content">
            <strong>{{ sender.name }}</strong>
            <span *ngIf="sender.email" class="text-muted">{{ sender.email }}</span>
          </div>
          <div class="actions">
  <button
    (click)="selectSender(sender)"
    class="btn btn-sm btn-secondary">

    ✏️ Editar

  </button>

  <button
    (click)="confirmDelete(sender)"
    class="btn btn-sm btn-danger">

    🗑 Eliminar

  </button>
</div>

        </div>
      </div>
    </div>
    <app-confirm-dialog
  [visible]="showDeleteDialog"
  title="Eliminar remitente"
  [message]="'¿Deseas eliminar el remitente ' + senderToDelete?.name + '?'"
  confirmText="Eliminar"
  cancelText="Cancelar"
  (confirm)="deleteSender()"
  (cancel)="cancelDelete()">
</app-confirm-dialog>
  `,
  styles: [`
    .page-header { margin-bottom: 2rem; }
    .page-header h1 { font-size: 1.875rem; font-weight: 700; color: var(--color-text); margin-bottom: 0.5rem; }
    .subtitle { color: var(--color-text-muted); }
    .card { background: white; border-radius: var(--radius-lg); padding: 2rem; box-shadow: var(--shadow-sm); }
    .mt-2 { margin-top: 1.5rem; }
    .form { display: flex; flex-direction: column; gap: 1.25rem; }
    .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
    .form-group label { font-weight: 600; color: var(--color-text); font-size: 0.875rem; }
    .form-control { padding: 0.75rem 1rem; border: 1.5px solid var(--color-border); border-radius: var(--radius-md); font-size: 1rem; transition: border-color 0.2s; }
    .form-control:focus { outline: none; border-color: var(--color-primary); }
    .form-text { color: var(--color-text-muted); font-size: 0.8rem; }
    .form-actions {
      margin-top: 1rem;
      display: flex;
      gap: 1rem;
    }
    .btn { padding: 0.75rem 1.5rem; border-radius: var(--radius-md); font-weight: 600; cursor: pointer; border: none; font-size: 1rem; transition: all 0.2s; }
    .btn-primary { background: var(--color-primary); color: white; }
    .btn-primary:hover { background: var(--color-primary-dark); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-secondary { background: var(--color-background); color: var(--color-text); border: 1px solid var(--color-border); }
    .btn-sm { padding: 0.5rem 1rem; font-size: 0.875rem; }
    .alert { padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1rem; }
    .alert-error { background: #fef2f2; color: var(--color-error); border: 1px solid #fecaca; }
    .list { display: flex; flex-direction: column; gap: 0.75rem; margin-top: 1rem; }
    .list-item {
  display: flex;
  align-items: center;
  padding: 1rem;
  background: var(--color-background);
  border-radius: var(--radius-md);
}
    .list-item-content {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
}
    .text-muted { color: var(--color-text-muted); font-size: 0.875rem; }
    .btn-outline {background: white;  color: var(--color-text);  border: 1.5px solid var(--color-border);}
    .btn-outline:hover {background: var(--color-background);}

   .actions {
  display: flex;
  gap: 0.5rem;
  margin-left: auto;
}

.btn-danger {
  background: #f14545;
  color: white;
}

.btn-danger:hover {
  background: #b91c1c;
}
  `]
})
export class SenderConfigComponent implements OnInit {
  private readonly senderService = inject(SenderService);

  senders = this.senderService.senders;
  loading = this.senderService.loading;
  error = this.senderService.error;

  formData = {
    name: '',
    email: '',
    phone: '',
    whatsappNumber: '',
  };
  editingSenderId: string | null = null;
  showDeleteDialog = false;
  senderToDelete: Sender | null = null;

  ngOnInit(): void {
    this.senderService.loadSenders();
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

  if (this.editingSenderId) {

    this.senderService.updateSender(
      this.editingSenderId,
      data
    );

  } else {

    this.senderService.createSender(data);

  }

  this.resetForm();

}

  selectSender(sender: Sender): void {
  this.editingSenderId = sender.id;

  this.formData = {
    name: sender.name,
    email: sender.email || '',
    phone: sender.phone || '',
    whatsappNumber: sender.whatsappNumber || '',
  };
}

  confirmDelete(sender: Sender): void {
    this.senderToDelete = sender;
    this.showDeleteDialog = true;
  }

  cancelDelete(): void {
    this.showDeleteDialog = false;
    this.senderToDelete = null;
  }

  deleteSender(): void {

    if (!this.senderToDelete) {
      return;
    }

    this.senderService.deleteSender(this.senderToDelete.id);

    // Si estaba editando ese remitente, limpiamos el formulario
    if (this.editingSenderId === this.senderToDelete.id) {
      this.resetForm();
    }

    this.cancelDelete();
  }

  resetForm(): void {

    this.editingSenderId = null;

    this.formData = {
      name: '',
      email: '',
      phone: '',
      whatsappNumber: '',
    };

  }
}
