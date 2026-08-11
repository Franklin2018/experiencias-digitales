import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-share-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-overlay" (click)="onClose()" *ngIf="isOpen()">
      <div class="modal-card" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>📤 Compartir experiencia</h3>
          <button class="close-btn" (click)="onClose()">✕</button>
        </div>

        <div class="modal-body">
          <!-- Preview -->
          <div class="share-preview">
            <div class="preview-icon">🎁</div>
            <h4 class="preview-title">{{ experienceName() || 'Experiencia' }}</h4>
            <p class="preview-subtitle" *ngIf="senderName()">
              Creada por <strong>{{ senderName() }}</strong>
            </p>
          </div>

          <!-- URL -->
          <div class="url-box">
            <code class="url-text">{{ shareUrl }}</code>
            <button
              class="copy-btn"
              [class.copied]="justCopied()"
              (click)="copyLink()"
              title="Copiar enlace">
              <span *ngIf="!justCopied()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              </span>
              <span *ngIf="justCopied()">✓</span>
              {{ justCopied() ? '¡Copiado!' : 'Copiar' }}
            </button>
          </div>

          <!-- Actions -->
          <div class="share-actions">
            <button class="share-btn whatsapp" (click)="shareWhatsApp()">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </button>
            <button class="share-btn facebook" (click)="shareFacebook()">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </button>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn-close" (click)="onClose()">Cerrar</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.45);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      animation: fadeIn 0.25s ease;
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
      animation: popIn 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      overflow: hidden;
    }
    @keyframes popIn {
      from { opacity: 0; transform: scale(0.92) translateY(16px); }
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
      gap: 1.25rem;
    }
    .share-preview {
      text-align: center;
    }
    .preview-icon {
      font-size: 3rem;
      margin-bottom: 0.5rem;
    }
    .preview-title {
      margin: 0 0 0.25rem;
      font-size: 1.25rem;
      font-weight: 700;
      color: #1e293b;
    }
    .preview-subtitle {
      margin: 0;
      font-size: 0.9rem;
      color: #64748b;
    }
    .url-box {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1rem;
      background: #f8fafc;
      border-radius: 14px;
      border: 1px solid #e2e8f0;
    }
    .url-text {
      flex: 1;
      font-size: 0.8rem;
      color: #475569;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      background: none;
      border: none;
      font-family: 'SF Mono', monospace;
    }
    .copy-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.5rem 0.875rem;
      border-radius: 10px;
      border: none;
      background: white;
      color: #6366f1;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
      white-space: nowrap;
      flex-shrink: 0;
    }
    .copy-btn:hover {
      background: #6366f1;
      color: white;
    }
    .copy-btn.copied {
      background: #22c55e;
      color: white;
    }
    .share-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
    }
    .share-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.85rem 1rem;
      border-radius: 14px;
      border: none;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      color: white;
    }
    .share-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(0,0,0,0.15);
    }
    .share-btn.whatsapp {
      background: linear-gradient(135deg, #25d366, #128c7e);
    }
    .share-btn.facebook {
      background: linear-gradient(135deg, #1877f2, #166fe5);
    }
    .modal-footer {
      padding: 1rem 1.5rem;
      border-top: 1px solid #f1f5f9;
      display: flex;
      justify-content: center;
    }
    .btn-close {
      padding: 0.65rem 1.5rem;
      border-radius: 12px;
      border: none;
      background: #f1f5f9;
      color: #64748b;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-close:hover {
      background: #e2e8f0;
      color: #1e293b;
    }
    @media (max-width: 480px) {
      .modal-card { max-width: 100%; }
      .share-actions { grid-template-columns: 1fr; }
    }
  `]
})
export class ShareModalComponent {
  isOpen = input.required<boolean>();
  slug = input.required<string>();
  experienceName = input<string>('');
  senderName = input<string>('');
  close = output<void>();

  justCopied = signal(false);

  get shareUrl(): string {
    return `${window.location.origin}/share/${this.slug()}`;
  }

  copyLink(): void {
    navigator.clipboard.writeText(this.shareUrl).then(() => {
      this.justCopied.set(true);
      setTimeout(() => this.justCopied.set(false), 2000);
    }).catch(() => {});
  }

  shareWhatsApp(): void {
    const text = encodeURIComponent(
      `¡Mira esta experiencia digital! ${this.experienceName() || 'Una experiencia única'} creada por ${this.senderName() || 'alguien especial'} 💝`
    );
    const url = encodeURIComponent(this.shareUrl);
    window.open(`https://wa.me/?text=${text}%20${url}`, '_blank');
  }

  shareFacebook(): void {
    const url = encodeURIComponent(this.shareUrl);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
  }

  onClose(): void {
    this.close.emit();
  }
}
