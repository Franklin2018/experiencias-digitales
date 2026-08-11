import { Component, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QrCodeService } from '../../services/qr-code.service';

@Component({
  selector: 'app-qr-code-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-overlay" (click)="onClose()" *ngIf="isOpen()">
      <div class="modal-card" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>{{ title() }}</h3>
          <button class="close-btn" (click)="onClose()">✕</button>
        </div>

        <div class="modal-body">
          <!-- Loading -->
          <div class="loading-state" *ngIf="qrService.loading()">
            <div class="spinner"></div>
            <p>Generando código QR...</p>
          </div>

          <!-- Error -->
          <div class="error-state" *ngIf="qrService.error() && !qrService.loading()">
            <span class="error-icon">⚠️</span>
            <p>{{ qrService.error() }}</p>
            <button class="btn btn-primary" (click)="generate()">Reintentar</button>
          </div>

          <!-- QR Display -->
          <div class="qr-display" *ngIf="qrService.currentQr() && !qrService.loading() && !qrService.error()">
            <div class="qr-image-wrapper">
              <img [src]="qrService.currentQr()!.imageUrl" alt="Código QR" class="qr-image">
            </div>
            <div class="qr-url">
              <span class="url-label">URL pública:</span>
              <code class="url-value">{{ publicUrl() }}</code>
              <button class="copy-btn" (click)="copyUrl()" title="Copiar URL">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              </button>
            </div>
          </div>

          <!-- No QR yet -->
          <div class="no-qr" *ngIf="!qrService.currentQr() && !qrService.loading() && !qrService.error() && mode() === 'generate'">
            <span class="no-qr-icon">📱</span>
            <p>Esta experiencia aún no tiene un código QR.</p>
            <button class="btn btn-primary" (click)="generate()">Generar QR</button>
          </div>
        </div>

        <!-- Actions -->
        <div class="modal-footer" *ngIf="qrService.currentQr() && !qrService.loading()">
          <button class="btn btn-secondary" (click)="onClose()">Cerrar</button>
          <button class="btn btn-primary" (click)="download()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Descargar PNG
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.5);
      backdrop-filter: blur(4px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      animation: fadeIn 0.2s ease;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    .modal-card {
      background: white;
      border-radius: 24px;
      width: 100%;
      max-width: 420px;
      box-shadow: 0 25px 60px rgba(0,0,0,0.2);
      animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      overflow: hidden;
    }
    @keyframes popIn {
      from { opacity: 0; transform: scale(0.9) translateY(20px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid #f1f5f9;
    }
    .modal-header h3 {
      margin: 0;
      font-size: 1.15rem;
      font-weight: 700;
      color: #1e293b;
    }
    .close-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: none;
      background: #f1f5f9;
      color: #64748b;
      cursor: pointer;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .close-btn:hover {
      background: #e2e8f0;
      color: #1e293b;
    }
    .modal-body {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }
    .loading-state, .error-state, .no-qr {
      text-align: center;
      padding: 2rem 1rem;
    }
    .spinner {
      width: 40px;
      height: 40px;
      border: 3px solid #e2e8f0;
      border-top-color: #6366f1;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .error-icon { font-size: 2.5rem; display: block; margin-bottom: 0.5rem; }
    .error-state p { color: #ef4444; margin-bottom: 1rem; }
    .qr-display {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1.25rem;
    }
    .qr-image-wrapper {
      padding: 1.5rem;
      background: linear-gradient(135deg, #f5f3ff, #ede9fe);
      border-radius: 20px;
      border: 1px solid #ddd6fe;
    }
    .qr-image {
      width: 220px;
      height: 220px;
      object-fit: contain;
      display: block;
    }
    .qr-url {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      width: 100%;
      padding: 0.75rem 1rem;
      background: #f8fafc;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
    }
    .url-label {
      font-size: 0.75rem;
      color: #94a3b8;
      font-weight: 500;
      white-space: nowrap;
    }
    .url-value {
      flex: 1;
      font-size: 0.8rem;
      color: #475569;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      background: none;
      border: none;
      font-family: monospace;
    }
    .copy-btn {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      border: none;
      background: white;
      color: #6366f1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }
    .copy-btn:hover {
      background: #6366f1;
      color: white;
    }
    .no-qr-icon { font-size: 3rem; display: block; margin-bottom: 0.75rem; }
    .no-qr p { color: #64748b; margin-bottom: 1rem; }
    .modal-footer {
      display: flex;
      gap: 0.75rem;
      justify-content: flex-end;
      padding: 1rem 1.5rem;
      border-top: 1px solid #f1f5f9;
      background: #fafafa;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      padding: 0.65rem 1.25rem;
      border-radius: 12px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      border: none;
    }
    .btn-primary {
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: white;
    }
    .btn-primary:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(99,102,241,0.3);
    }
    .btn-secondary {
      background: white;
      color: #374151;
      border: 1px solid #e2e8f0;
    }
    .btn-secondary:hover {
      background: #f8fafc;
    }
  `]
})
export class QrCodeModalComponent {
  readonly qrService = inject(QrCodeService);
  //readonly qrServicePublic = this.qrService;

  isOpen = input.required<boolean>();
  experienceId = input.required<string>();
  slug = input.required<string>();
  mode = input<'generate' | 'view'>('view');
  title = input<string>('Código QR');
  close = output<void>();

  //get qrService() { return this.qrServicePublic; }

  publicUrl(): string {
    return `${window.location.origin}/x/${this.slug()}`;
  }

  generate(): void {
    this.qrService.generateQr(this.experienceId());
  }

  download(): void {
    const qr = this.qrService.currentQr();
    if (qr) {
      this.qrService.downloadQr(qr.imageUrl, `qr-${this.slug()}.png`);
    }
  }

  copyUrl(): void {
    navigator.clipboard.writeText(this.publicUrl()).catch(() => {});
  }

  onClose(): void {
    this.close.emit();
  }
}
