import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PublicAccessService } from '../../services/public-access.service';
import { SharedPublication, SharedContent, SharedFile } from '../../../share/models/shared-publication.model';

@Component({
  selector: 'app-share-view',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Loading -->
    <div class="share-page" *ngIf="loading()">
      <div class="share-loading">
        <div class="spinner-glow"></div>
        <p>Preparando experiencia...</p>
      </div>
    </div>

    <!-- Error / Not Found -->
    <div class="share-page" *ngIf="!loading() && error()">
      <div class="share-error">
        <div class="error-illustration">🔍</div>
        <h2>Publicación no encontrada</h2>
        <p>{{ error() }}</p>
        <a routerLink="/" class="cta-btn">Descubrir Experiencias Digitales</a>
      </div>
    </div>

    <!-- Publicación activa -->
    <div class="share-page" *ngIf="!loading() && !error() && publication()">
      <!-- Hero -->
      <header class="share-hero">
        <div class="hero-glow"></div>
        <div class="hero-content">
          <span class="hero-badge">✨ Experiencia Digital</span>
          <h1 class="hero-title">{{ publication()?.experience?.name }}</h1>
          <p class="hero-subtitle" *ngIf="publication()?.experience?.sender?.name">
            Una experiencia única creada con cariño por <strong>{{ publication()!.experience!.sender!.name }}</strong>
          </p>
          <div class="hero-meta">
            <span class="meta-pill">{{ authorizedCount() }} detalles compartidos</span>
            <span class="meta-pill">💝 Para ti</span>
          </div>
        </div>
        <div class="hero-waves">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z" fill="rgba(255,255,255,0.08)"></path>
            <path d="M0,80 C480,140 960,20 1440,80 L1440,120 L0,120 Z" fill="rgba(255,255,255,0.05)"></path>
          </svg>
        </div>
      </header>

      <!-- Contenidos -->
      <main class="share-main">
        <div class="content-timeline">
          <div
            class="timeline-item"
            *ngFor="let content of authorizedContents(); let i = index"
            [attr.data-index]="i"
            [class.has-message]="content.message?.text">

            <!-- Indicador de orden -->
            <div class="timeline-dot">
              <span>{{ i + 1 }}</span>
            </div>

            <!-- Tarjeta de contenido -->
            <div class="timeline-card">
              <div class="card-header">
                <h3>{{ content.name }}</h3>
              </div>

              <!-- Mensaje / Carta -->
              <div class="card-message" *ngIf="content.message?.text">
                <div class="message-paper">
                  <p class="message-text">{{ content.message!.text }}</p>
                  <div class="message-signature" *ngIf="publication()?.experience?.sender?.name">
                    <span>— {{ publication()!.experience!.sender!.name }}</span>
                  </div>
                </div>
              </div>

              <!-- Archivos multimedia -->
              <div class="card-media" *ngIf="content.files && content.files.length > 0">
                <ng-container *ngFor="let file of content.files">
                  <!-- Imagen -->
                  <div class="media-frame image-frame" *ngIf="isImage(file)">
                    <img [src]="file.url" [alt]="file.originalName" loading="lazy">
                  </div>

                  <!-- Video -->
                  <div class="media-frame video-frame" *ngIf="isVideo(file)">
                    <video [src]="file.url" controls preload="metadata" playsinline></video>
                  </div>

                  <!-- Audio -->
                  <div class="media-frame audio-frame" *ngIf="isAudio(file)">
                    <div class="audio-visual">
                      <div class="audio-icon">🎵</div>
                      <div class="audio-info">
                        <span class="audio-name">{{ file.originalName }}</span>
                        <span class="audio-format">{{ file.format.toUpperCase() }}</span>
                      </div>
                    </div>
                    <audio [src]="file.url" controls preload="metadata" class="audio-player"></audio>
                  </div>

                  <!-- Documento -->
                  <div class="media-frame doc-frame" *ngIf="isDocument(file)">
                    <div class="doc-visual">
                      <span class="doc-icon">📄</span>
                      <span class="doc-name">{{ file.originalName }}</span>
                    </div>
                    <a [href]="file.url" target="_blank" rel="noopener" class="doc-link">Abrir documento</a>
                  </div>
                </ng-container>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- CTA Comercial -->
      <section class="share-cta">
        <div class="cta-glow"></div>
        <div class="cta-card">
          <div class="cta-icon">💫</div>
          <h2>¿Quieres crear una experiencia como esta?</h2>
          <p>Sorprende a alguien especial con una experiencia digital única. Mensajes, fotos, videos, música y más en un solo lugar.</p>
          <a routerLink="/" class="cta-btn-primary">Crear mi experiencia</a>
          <span class="cta-brand">Experiencias Digitales</span>
        </div>
      </section>

      <!-- Footer -->
      <footer class="share-footer">
        <p>Hecho con 💜 en <strong>Experiencias Digitales</strong></p>
        <p class="footer-sub">Cada momento cuenta. Cada detalle importa.</p>
      </footer>
    </div>
  `,
  styles: [`
    /* ═══════════════════════════════════════
       BASE & RESET
       ═══════════════════════════════════════ */
    .share-page {
      min-height: 100vh;
      background: #0f0f1a;
      color: #f8fafc;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      overflow-x: hidden;
    }

    /* ═══════════════════════════════════════
       LOADING & ERROR
       ═══════════════════════════════════════ */
    .share-loading, .share-error {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      text-align: center;
      padding: 2rem;
    }
    .spinner-glow {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: 3px solid rgba(99,102,241,0.2);
      border-top-color: #6366f1;
      animation: spin 1s linear infinite;
      margin-bottom: 1.5rem;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .share-loading p { color: #94a3b8; font-size: 1rem; }
    .error-illustration { font-size: 4rem; margin-bottom: 1rem; }
    .share-error h2 { font-size: 1.5rem; color: #f8fafc; margin: 0 0 0.5rem; }
    .share-error p { color: #94a3b8; margin: 0 0 1.5rem; max-width: 320px; }
    .cta-btn {
      display: inline-block;
      padding: 0.85rem 1.75rem;
      border-radius: 14px;
      background: linear-gradient(135deg, #6366f1, #7c3aed);
      color: white;
      font-weight: 600;
      text-decoration: none;
      font-size: 0.95rem;
      transition: all 0.25s;
      box-shadow: 0 8px 24px rgba(99,102,241,0.3);
    }
    .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(99,102,241,0.4); }

    /* ═══════════════════════════════════════
       HERO
       ═══════════════════════════════════════ */
    .share-hero {
      position: relative;
      padding: 4rem 1.5rem 6rem;
      text-align: center;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
      overflow: hidden;
    }
    .hero-glow {
      position: absolute;
      top: -40%;
      left: 50%;
      transform: translateX(-50%);
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%);
      pointer-events: none;
    }
    .hero-content { position: relative; z-index: 2; max-width: 640px; margin: 0 auto; }
    .hero-badge {
      display: inline-block;
      padding: 0.4rem 1rem;
      border-radius: 999px;
      background: rgba(99,102,241,0.15);
      color: #a5b4fc;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.05em;
      margin-bottom: 1rem;
      border: 1px solid rgba(99,102,241,0.25);
    }
    .hero-title {
      font-size: 2.25rem;
      font-weight: 800;
      color: #fff;
      margin: 0 0 0.75rem;
      line-height: 1.2;
      text-wrap: balance;
    }
    .hero-subtitle {
      font-size: 1.05rem;
      color: #cbd5e1;
      margin: 0 0 1.25rem;
      line-height: 1.5;
    }
    .hero-subtitle strong { color: #f8fafc; }
    .hero-meta {
      display: flex;
      gap: 0.5rem;
      justify-content: center;
      flex-wrap: wrap;
    }
    .meta-pill {
      padding: 0.35rem 0.9rem;
      border-radius: 999px;
      background: rgba(255,255,255,0.08);
      color: #94a3b8;
      font-size: 0.8rem;
      font-weight: 500;
      border: 1px solid rgba(255,255,255,0.06);
    }
    .hero-waves {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 80px;
      line-height: 0;
    }
    .hero-waves svg { width: 100%; height: 100%; }

    /* ═══════════════════════════════════════
       MAIN — TIMELINE
       ═══════════════════════════════════════ */
    .share-main {
      padding: 2rem 1rem 3rem;
      max-width: 720px;
      margin: 0 auto;
    }
    .content-timeline {
      position: relative;
      padding-left: 2.5rem;
    }
    .content-timeline::before {
      content: '';
      position: absolute;
      left: 15px;
      top: 0;
      bottom: 0;
      width: 2px;
      background: linear-gradient(180deg, #6366f1 0%, #7c3aed 50%, transparent 100%);
      border-radius: 2px;
    }
    .timeline-item {
      position: relative;
      margin-bottom: 2rem;
      animation: fadeSlideUp 0.6s ease both;
    }
    .timeline-item:nth-child(1) { animation-delay: 0.1s; }
    .timeline-item:nth-child(2) { animation-delay: 0.2s; }
    .timeline-item:nth-child(3) { animation-delay: 0.3s; }
    .timeline-item:nth-child(4) { animation-delay: 0.4s; }
    .timeline-item:nth-child(5) { animation-delay: 0.5s; }
    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(24px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .timeline-dot {
      position: absolute;
      left: -2.5rem;
      top: 0.25rem;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: linear-gradient(135deg, #6366f1, #7c3aed);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: 700;
      color: white;
      box-shadow: 0 0 0 4px #0f0f1a, 0 0 0 6px rgba(99,102,241,0.3);
      z-index: 2;
    }
    .timeline-card {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 20px;
      padding: 1.25rem;
      backdrop-filter: blur(8px);
      transition: all 0.3s;
    }
    .timeline-card:hover {
      background: rgba(255,255,255,0.06);
      border-color: rgba(99,102,241,0.2);
      transform: translateY(-2px);
    }
    .card-header h3 {
      margin: 0 0 0.75rem;
      font-size: 1.1rem;
      font-weight: 700;
      color: #f8fafc;
    }

    /* Mensaje / Carta */
    .card-message { margin-bottom: 0.75rem; }
    .message-paper {
      background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
      color: #451a03;
      padding: 1.25rem;
      border-radius: 16px;
      position: relative;
      box-shadow: 0 4px 16px rgba(251,191,36,0.15);
    }
    .message-paper::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; height: 4px;
      background: linear-gradient(90deg, #f59e0b, #d97706);
      border-radius: 16px 16px 0 0;
    }
    .message-text {
      margin: 0;
      font-size: 1rem;
      line-height: 1.7;
      font-style: italic;
      white-space: pre-wrap;
    }
    .message-signature {
      margin-top: 1rem;
      text-align: right;
      font-weight: 600;
      font-size: 0.9rem;
      color: #78350f;
    }

    /* Media frames */
    .card-media { display: flex; flex-direction: column; gap: 0.75rem; }
    .media-frame {
      border-radius: 16px;
      overflow: hidden;
      background: rgba(0,0,0,0.2);
    }
    .image-frame img {
      width: 100%;
      display: block;
      border-radius: 16px;
      transition: transform 0.4s;
    }
    .image-frame:hover img { transform: scale(1.02); }
    .video-frame video {
      width: 100%;
      display: block;
      border-radius: 16px;
    }

    /* Audio frame */
    .audio-frame {
      padding: 1rem;
      background: rgba(99,102,241,0.08);
      border: 1px solid rgba(99,102,241,0.15);
    }
    .audio-visual {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.75rem;
      min-width: 0;
    }

    .audio-icon {
      font-size: 1.75rem;
      flex-shrink: 0;
    }

    .audio-info {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }

    .audio-name {
      font-size: 0.9rem;
      font-weight: 600;
      color: #f8fafc;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .audio-format { font-size: 0.75rem; color: #94a3b8; }
    .audio-player {
      width: 100%;
      height: 40px;
      border-radius: 8px;
    }
    .audio-player::-webkit-media-controls-panel {
      background: rgba(255,255,255,0.1);
    }

    /* Document frame */
    .doc-frame {
      padding: 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      background: rgba(255,255,255,0.04);
      border: 1px dashed rgba(255,255,255,0.12);
    }
    .doc-visual {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      min-width: 0;
      flex: 1;
    }
    .doc-icon { font-size: 1.5rem; }
    .doc-name {
      font-size: 0.9rem;
      font-weight: 500;
      color: #e2e8f0;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .doc-link {
      padding: 0.5rem 1rem;
      border-radius: 10px;
      background: rgba(99,102,241,0.15);
      color: #a5b4fc;
      font-size: 0.85rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
      white-space: nowrap;
    }
    .doc-link:hover { background: rgba(99,102,241,0.3); color: white; }

    /* ═══════════════════════════════════════
       CTA COMERCIAL
       ═══════════════════════════════════════ */
    .share-cta {
      position: relative;
      padding: 3rem 1.5rem;
      text-align: center;
      overflow: hidden;
    }
    .cta-glow {
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at center, rgba(99,102,241,0.12) 0%, transparent 70%);
      pointer-events: none;
    }
    .cta-card {
      position: relative;
      max-width: 480px;
      margin: 0 auto;
      padding: 2.5rem 1.5rem;
      background: linear-gradient(135deg, rgba(99,102,241,0.1), rgba(124,58,237,0.1));
      border: 1px solid rgba(99,102,241,0.2);
      border-radius: 24px;
      backdrop-filter: blur(12px);
    }
    .cta-icon { font-size: 3rem; margin-bottom: 1rem; }
    .cta-card h2 {
      font-size: 1.4rem;
      font-weight: 800;
      color: #fff;
      margin: 0 0 0.75rem;
    }
    .cta-card p {
      color: #94a3b8;
      font-size: 0.95rem;
      line-height: 1.6;
      margin: 0 0 1.5rem;
    }
    .cta-btn-primary {
      display: inline-block;
      padding: 0.9rem 2rem;
      border-radius: 16px;
      background: linear-gradient(135deg, #6366f1, #7c3aed);
      color: white;
      font-weight: 700;
      font-size: 1rem;
      text-decoration: none;
      transition: all 0.25s;
      box-shadow: 0 8px 28px rgba(99,102,241,0.35);
    }
    .cta-btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 36px rgba(99,102,241,0.45);
    }
    .cta-brand {
      display: block;
      margin-top: 1.25rem;
      font-size: 0.8rem;
      color: #64748b;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    /* ═══════════════════════════════════════
       FOOTER
       ═══════════════════════════════════════ */
    .share-footer {
      text-align: center;
      padding: 2rem 1rem 3rem;
      border-top: 1px solid rgba(255,255,255,0.04);
    }
    .share-footer p {
      margin: 0;
      color: #64748b;
      font-size: 0.9rem;
    }
    .share-footer strong { color: #94a3b8; }
    .footer-sub {
      margin-top: 0.35rem !important;
      font-size: 0.8rem !important;
      color: #475569 !important;
    }

    /* ═══════════════════════════════════════
       RESPONSIVE
       ═══════════════════════════════════════ */
    @media (min-width: 768px) {
      .share-hero { padding: 5rem 2rem 7rem; }
      .hero-title { font-size: 3rem; }
      .hero-subtitle { font-size: 1.15rem; }
      .share-main { padding: 3rem 2rem 4rem; }
      .content-timeline {
        padding-left: 2.25rem;
      }
      .content-timeline::before {
        left: 11px;
      }
       .timeline-dot {
        left: -2.25rem;
        width: 26px;
        height: 26px;
        font-size: 0.7rem;
        box-shadow: 0 0 0 3px #0f0f1a,
                    0 0 0 4px rgba(99,102,241,0.3);
      }
      .timeline-card { padding: 1.5rem; }
      .card-header h3 { font-size: 1.2rem; }
      .share-cta { padding: 4rem 2rem; }
      .cta-card { padding: 3rem 2rem; }
      .cta-card h2 { font-size: 1.6rem; }
    }

    @media (max-width: 480px) {
      .hero-title { font-size: 1.75rem; }
      .content-timeline { padding-left: 2rem; }
      .content-timeline::before { left: 11px; }
      .timeline-dot {
        left: -2rem;
        width: 26px;
        height: 26px;
        font-size: 0.7rem;
        box-shadow: 0 0 0 3px #0f0f1a, 0 0 0 4px rgba(99,102,241,0.3);
      }
      .timeline-card { padding: 1rem; border-radius: 16px; }
      .message-paper { padding: 1rem; }
      .cta-card { padding: 2rem 1.25rem; }
    }
  `]
})
export class ShareViewComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly publicAccess = inject(PublicAccessService);

  shareSlug = '';
  publication = signal<SharedPublication | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.shareSlug = this.route.snapshot.paramMap.get('shareSlug') || '';
    if (!this.shareSlug) {
      this.router.navigate(['/']);
      return;
    }
    this.loadPublication();
  }

  private loadPublication(): void {
    this.loading.set(true);
    this.error.set(null);
    this.publicAccess.getSharedPublication(this.shareSlug)
      .then((data: SharedPublication) => {
        this.publication.set(data);
        this.loading.set(false);
      })
      .catch((err: string) => {
        this.error.set(err || 'La publicación no existe o ha sido eliminada');
        this.loading.set(false);
      });
  }

  authorizedContents(): SharedContent[] {
    const pub = this.publication();
    if (!pub?.authorizedContents) return [];
    return [...pub.authorizedContents].sort((a, b) => a.order - b.order);
  }

  authorizedCount(): number {
    return this.authorizedContents().length;
  }

  isImage(file: SharedFile): boolean {
    return file.type === 'image' || file.format?.includes('jpg') || file.format?.includes('png') || file.format?.includes('webp') || false;
  }

  isVideo(file: SharedFile): boolean {
    return file.type === 'video' || file.format?.includes('mp4') || file.format?.includes('webm') || false;
  }

  isAudio(file: SharedFile): boolean {
    return file.type === 'audio' || file.format?.includes('mp3') || file.format?.includes('wav') || file.format?.includes('ogg') || false;
  }

  isDocument(file: SharedFile): boolean {
    return file.type === 'document' || file.format?.includes('pdf') || false;
  }
}
