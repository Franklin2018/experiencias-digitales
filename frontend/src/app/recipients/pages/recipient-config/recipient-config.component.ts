import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Recipient, RecipientService } from '../../services/recipient.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-recipient-config',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ConfirmDialogComponent,
  ],
  template: `
    <div class="page-header">
      <h1>💌 Configuración del Destinatario</h1>
      <p class="subtitle">Configura la información de quien recibirá la experiencia</p>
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
            placeholder="Ej: María González"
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
            placeholder="Ej: maria@email.com"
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
            placeholder="Ej: +56987654321"
            class="form-control"
          />
        </div>

        <div class="form-group">
          <label for="birthday">Fecha de cumpleaños</label>
          <input
            id="birthday"
            type="date"
            [(ngModel)]="formData.birthday"
            name="birthday"
            class="form-control"
          />
          <small class="form-text">Solo se usa el día y el mes</small>
        </div>

<div class="form-actions">
  <button
    type="submit"
    [disabled]="loading() || !formData.name"
    class="btn btn-primary">

    <span *ngIf="loading()">Guardando...</span>

    <span *ngIf="!loading()">
      {{ editingRecipientId ? '✏️ Actualizar Destinatario' : '💾 Guardar Destinatario' }}
    </span>

  </button>

  <button
    *ngIf="editingRecipientId"
    type="button"
    class="btn btn-outline"
    (click)="resetForm()">

    ❌ Cancelar

  </button>
</div>
      </form>
    </div>

    <div *ngIf="recipients().length > 0" class="card mt-2">
      <h3>Destinatarios guardados</h3>
      <div class="list">
        <div *ngFor="let recipient of recipients()" class="list-item">
          <div class="list-item-content">
            <strong>{{ recipient.name }}</strong>
            <span *ngIf="recipient.email" class="text-muted">{{ recipient.email }}</span>
          </div>
          <div class="actions">

  <button
    (click)="selectRecipient(recipient)"
    class="btn btn-sm btn-secondary">

    ✏️ Editar

  </button>

  <button
    (click)="confirmDelete(recipient)"
    class="btn btn-sm btn-danger">

    🗑 Eliminar

  </button>

</div>

        </div>
      </div>
    </div>
    <app-confirm-dialog
            [visible]="showDeleteDialog"
            title="Eliminar destinatario"
            [message]="'¿Deseas eliminar el destinatario ' + recipientToDelete?.name + '?'"
            confirmText="Eliminar"
            cancelText="Cancelar"
            (confirm)="deleteRecipient()"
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
    .form-actions { margin-top: 1rem; }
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
      gap: 0.75rem;
      padding: 1rem;
      background: var(--color-background);
      border-radius: var(--radius-md);
      min-width: 0;
    }

    .list-item-content {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      flex: 1;
      min-width: 0;
      overflow: hidden;
    }
    .text-muted { color: var(--color-text-muted); font-size: 0.875rem; }
    .btn-outline {
      background: white;
      color: var(--color-text);
      border: 1.5px solid var(--color-border);
    }

    .btn-outline:hover {
      background: var(--color-background);
    }
    .actions {
      display: flex;
      gap: 0.5rem;
      margin-left: auto;
      flex-shrink: 0;
      flex-wrap: wrap;
    }

    .btn-danger {
      background: #f14545;
      color: white;
    }

    .btn-danger:hover {
      background: #b91c1c;
    }

    .form-actions {
      margin-top: 1rem;
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }
      
    @media (max-width: 640px) {
      .card {
      padding: 1.25rem;
      }
    }
  `]
})
export class RecipientConfigComponent implements OnInit {
  private readonly recipientService = inject(RecipientService);

  recipients = this.recipientService.recipients;
  loading = this.recipientService.loading;
  error = this.recipientService.error;

  formData = {
    name: '',
    email: '',
    phone: '',
    birthday: '',
  };

  editingRecipientId: string | null = null;
  showDeleteDialog = false;
  recipientToDelete: Recipient | null = null;

  ngOnInit(): void {
    // Asegurar que no quede estado residual de una sesión o navegación previa
    this.resetForm();
    this.recipientService.loadRecipients();
  }

  // ok-------
  onSubmit(): void {

  if (!this.formData.name.trim()) {
    return;
  }

  const data = {
      name: this.formData.name,
      email: this.formData.email || undefined,
      phone: this.formData.phone || undefined,
      birthday: this.formData.birthday || undefined,
  };

  if (this.editingRecipientId) {

    this.recipientService.updateRecipient(
      this.editingRecipientId,
      data
    );

  } else {

    this.recipientService.createRecipient(data);

  }

  this.resetForm();

}

  selectRecipient(recipient: Recipient): void {
    this.editingRecipientId = recipient.id;
    this.formData = {
      name: recipient.name,
      email: recipient.email || '',
      phone: recipient.phone || '',
      birthday: recipient.birthday ? recipient.birthday.split('T')[0] : '',
    };
  }

  confirmDelete(recipient: Recipient): void {
  this.recipientToDelete = recipient;
  this.showDeleteDialog = true;
}

cancelDelete(): void {
  this.showDeleteDialog = false;
  this.recipientToDelete = null;
}

  deleteRecipient(): void {

    if (!this.recipientToDelete) {
      return;
    }

    this.recipientService.deleteRecipient(this.recipientToDelete.id);

    if (this.editingRecipientId === this.recipientToDelete.id) {
      this.resetForm();
    }

    this.cancelDelete();
  }


  resetForm(): void {

    this.editingRecipientId = null;

    this.formData = { name: '', email: '', phone: '', birthday: '' };

  }
}
