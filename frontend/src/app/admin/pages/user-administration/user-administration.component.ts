import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminService } from '../../services/admin.service';
import { ToastService } from '@shared/services/toast.service';
import { ConfirmDialogComponent } from '@shared/components/confirm-dialog/confirm-dialog.component';
import { SenderAdmin, AdminSenderRole, AdminSenderStatus } from '../../models/admin.model';

@Component({
  selector: 'app-user-administration',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ConfirmDialogComponent],
  templateUrl: './user-administration.component.html',
  styleUrls: ['./user-administration.component.css']
})
export class UserAdministrationComponent implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly toastService = inject(ToastService);

  // Datos
  readonly senders = signal<SenderAdmin[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  // Paginación
  readonly currentPage = signal(1);
  readonly totalPages = signal(1);
  readonly limit = signal(20);
  readonly total = signal(0);

  // Filtros
  readonly searchQuery = signal('');
  readonly statusFilter = signal<AdminSenderStatus | ''>('');
  readonly roleFilter = signal<AdminSenderRole | ''>('');

  // Confirm Dialog
  readonly dialogVisible = signal(false);
  readonly dialogTitle = signal('');
  readonly dialogMessage = signal('');
  readonly dialogConfirmText = signal('Confirmar');
  private dialogConfirmAction: () => void = () => {};

  // Estado de sender en operación (para deshabilitar botones)
  readonly processingId = signal<string | null>(null);

  ngOnInit(): void {
    this.loadSenders();
  }

  loadSenders(): void {
    this.loading.set(true);
    this.error.set(null);

    this.adminService.getSenders({
      search: this.searchQuery() || undefined,
      status: this.statusFilter() || undefined,
      role: this.roleFilter() || undefined,
      page: this.currentPage(),
      limit: this.limit()
    }).subscribe({
      next: (response) => {
        this.senders.set(response.items);
        this.total.set(response.total);
        this.totalPages.set(response.totalPages);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.message || 'Error al cargar usuarios');
        this.loading.set(false);
      }
    });
  }

  onSearch(): void {
    this.currentPage.set(1);
    this.loadSenders();
  }

  onPageChange(page: number): void {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
    this.loadSenders();
  }

  clearFilters(): void {
    this.searchQuery.set('');
    this.statusFilter.set('');
    this.roleFilter.set('');
    this.currentPage.set(1);
    this.loadSenders();
  }

  // ===== ACCIONES =====

  onActivate(sender: SenderAdmin): void {
    this.processingId.set(sender.id);
    this.adminService.activate(sender.id).subscribe({
      next: () => {
        this.toastService.show(`Usuario "${sender.name}" activado`, 'success');
        this.loadSenders();
        this.processingId.set(null);
      },
      error: (err) => {
        this.toastService.show(err.error?.message || 'Error al activar usuario', 'error');
        this.processingId.set(null);
      }
    });
  }

  onBlock(sender: SenderAdmin): void {
    this.openConfirmDialog(
      'Bloquear usuario',
      `¿Estás seguro de bloquear a "${sender.name}"? No podrá iniciar sesión.`,
      'Bloquear',
      () => {
        this.processingId.set(sender.id);
        this.adminService.block(sender.id).subscribe({
          next: () => {
            this.toastService.show(`Usuario "${sender.name}" bloqueado`, 'success');
            this.loadSenders();
            this.processingId.set(null);
          },
          error: (err) => {
            this.toastService.show(err.error?.message || 'Error al bloquear usuario', 'error');
            this.processingId.set(null);
          }
        });
      }
    );
  }

  onChangeRole(sender: SenderAdmin): void {
    const newRole: AdminSenderRole = sender.role === 'ADMIN' ? 'SENDER' : 'ADMIN';
    const actionText = newRole === 'ADMIN' ? 'ascender a administrador' : 'cambiar a remitente';

    this.openConfirmDialog(
      'Cambiar rol',
      `¿Estás seguro de ${actionText} a "${sender.name}"?`,
      'Cambiar rol',
      () => {
        this.processingId.set(sender.id);
        this.adminService.changeRole(sender.id, newRole).subscribe({
          next: () => {
            this.toastService.show(`Rol de "${sender.name}" actualizado`, 'success');
            this.loadSenders();
            this.processingId.set(null);
          },
          error: (err) => {
            this.toastService.show(err.error?.message || 'Error al cambiar rol', 'error');
            this.processingId.set(null);
          }
        });
      }
    );
  }

  onDelete(sender: SenderAdmin): void {
    this.openConfirmDialog(
      'Eliminar usuario',
      `¿Estás seguro de eliminar a "${sender.name}"? Esta acción es irreversible.`,
      'Eliminar',
      () => {
        this.processingId.set(sender.id);
        this.adminService.remove(sender.id).subscribe({
          next: () => {
            this.toastService.show(`Usuario "${sender.name}" eliminado`, 'success');
            this.loadSenders();
            this.processingId.set(null);
          },
          error: (err) => {
            this.toastService.show(err.error?.message || 'Error al eliminar usuario', 'error');
            this.processingId.set(null);
          }
        });
      }
    );
  }

  // ===== CONFIRM DIALOG =====

  private openConfirmDialog(title: string, message: string, confirmText: string, action: () => void): void {
    this.dialogTitle.set(title);
    this.dialogMessage.set(message);
    this.dialogConfirmText.set(confirmText);
    this.dialogConfirmAction = action;
    this.dialogVisible.set(true);
  }

  onDialogConfirm(): void {
    this.dialogConfirmAction();
    this.dialogVisible.set(false);
  }

  onDialogCancel(): void {
    this.dialogVisible.set(false);
  }

  // ===== HELPERS =====

  getStatusLabel(status: AdminSenderStatus): string {
    const labels: Record<AdminSenderStatus, string> = {
      PENDING: 'Pendiente',
      ACTIVE: 'Activo',
      BLOCKED: 'Bloqueado'
    };
    return labels[status] || status;
  }

  getStatusClass(status: AdminSenderStatus): string {
    return `status-${status.toLowerCase()}`;
  }

  getRoleLabel(role: AdminSenderRole): string {
    return role === 'ADMIN' ? 'Administrador' : 'Remitente';
  }
}