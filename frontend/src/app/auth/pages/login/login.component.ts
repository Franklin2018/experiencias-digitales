import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, LoadingSpinnerComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly statusMessage = signal<'pending' | 'blocked' | null>(null);
  readonly showPassword = signal(false);

  readonly loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  togglePasswordVisibility(): void {
    this.showPassword.update(value => !value);
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);
    this.statusMessage.set(null);

    const { email, password } = this.loginForm.value;

    this.authService.login({ email: email!, password: password! }).subscribe({
      next: () => {
        this.loading.set(false);
        const returnUrl = this.router.routerState.snapshot.root.queryParams['returnUrl'] as string | undefined;
        this.router.navigateByUrl(returnUrl || '/panel');
      },
      error: (err) => {
        this.loading.set(false);
        const message = err.error?.message || '';

        if (err.status === 401) {
          this.errorMessage.set('Credenciales inválidas. Verifica tu email y contraseña.');
        } else if (err.status === 403) {
          if (message.toLowerCase().includes('pendiente')) {
            this.statusMessage.set('pending');
          } else if (message.toLowerCase().includes('bloqueada')) {
            this.statusMessage.set('blocked');
          } else {
            this.errorMessage.set('Acceso denegado.');
          }
        } else if (err.status === 429) {
          this.errorMessage.set('Demasiados intentos. Espera un momento.');
        } else {
          this.errorMessage.set('Error al iniciar sesión. Intente nuevamente.');
        }
      }
    });
  }
}
