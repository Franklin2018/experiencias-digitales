import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdf.worker.min.js';

@Component({
  selector: 'app-pdf-viewer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pdf-viewer-wrapper">

      <!-- Controles de zoom -->
      <div class="pdf-controls" *ngIf="totalPages() > 0">
        <button class="pdf-ctrl-btn" (click)="zoomOut()" [disabled]="zoom() <= 0.5" title="Reducir zoom">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <line x1="8" y1="11" x2="14" y2="11"></line>
          </svg>
        </button>
        <span class="pdf-zoom-label">{{ zoomPercent() }}%</span>
        <button class="pdf-ctrl-btn" (click)="zoomIn()" [disabled]="zoom() >= 2.5" title="Aumentar zoom">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <line x1="11" y1="8" x2="11" y2="14"></line>
            <line x1="8" y1="11" x2="14" y2="11"></line>
          </svg>
        </button>
        <span class="pdf-page-label">{{ totalPages() }} pág.</span>
      </div>

      <!-- Canvas por página (scroll vertical continuo) -->
      <div class="pdf-pages-scroll" #scrollContainer>
        <div *ngIf="loading()" class="pdf-loading">
          <div class="pdf-spinner"></div>
          <span>Cargando documento...</span>
        </div>
        <div *ngIf="renderError()" class="pdf-error">
          <span>No se pudo cargar el PDF.</span>
        </div>
        <div
          *ngFor="let p of pages(); let i = index"
          class="pdf-page-wrap">
          <canvas [id]="'pdf-canvas-' + instanceId + '-' + i"></canvas>
        </div>
      </div>

    </div>
  `,
  styleUrls: ['./pdf-viewer.component.css']
})
export class PdfViewerComponent implements OnChanges, AfterViewInit, OnDestroy {
  @Input({ required: true }) url!: string;
  @ViewChild('scrollContainer') scrollContainer!: ElementRef<HTMLElement>;

  readonly instanceId = Math.random().toString(36).slice(2, 7);

  loading   = signal(true);
  renderError = signal(false);
  totalPages  = signal(0);
  zoom        = signal(1.0);
  pages       = signal<number[]>([]);

  private pdfDoc: pdfjsLib.PDFDocumentProxy | null = null;
  private renderTask: pdfjsLib.RenderTask | null = null;
  private resizeObserver?: ResizeObserver;
  private resizeTimer?: ReturnType<typeof setTimeout>;
  private lastContainerWidth = 0;
  private isRendering = false;
  private rerenderPending = false;

  get zoomPercent(): ReturnType<typeof signal<number>> {
    return signal(Math.round(this.zoom() * 100));
  }

  async ngOnChanges(changes: SimpleChanges): Promise<void> {
    if (changes['url'] && this.url) {
      await this.loadPdf();
    }
  }

  ngAfterViewInit(): void {
  const container = this.scrollContainer.nativeElement;

  this.lastContainerWidth = container.clientWidth;

  this.resizeObserver = new ResizeObserver(() => {
    const width = container.clientWidth;

    if (!this.pdfDoc || width === this.lastContainerWidth) {
      return;
    }

    this.lastContainerWidth = width;

    clearTimeout(this.resizeTimer);

    this.resizeTimer = setTimeout(() => {
      this.renderAllPages();
    }, 100);
  });

  this.resizeObserver.observe(container);
}

  async zoomIn(): Promise<void> {
    if (this.zoom() >= 2.5) return;
    this.zoom.set(Math.min(2.5, Math.round((this.zoom() + 0.25) * 100) / 100));
    await this.renderAllPages();
  }

  async zoomOut(): Promise<void> {
    if (this.zoom() <= 0.5) return;
    this.zoom.set(Math.max(0.5, Math.round((this.zoom() - 0.25) * 100) / 100));
    await this.renderAllPages();
  }

  private async loadPdf(): Promise<void> {
    this.loading.set(true);
    this.renderError.set(false);
    this.totalPages.set(0);
    this.pages.set([]);
    this.pdfDoc = null;

    try {
      const loadingTask = pdfjsLib.getDocument({ url: this.url, withCredentials: false });
      this.pdfDoc = await loadingTask.promise;
      const count = this.pdfDoc.numPages;
      this.totalPages.set(count);
      this.pages.set(Array.from({ length: count }, (_, i) => i + 1));
      this.loading.set(false);
      // Esperar a que Angular renderice los canvas
      setTimeout(() => {
        this.renderAllPages();
      }, 0);
    } catch (err) {
      this.loading.set(false);
      this.renderError.set(true);
    }
  }

  private async renderAllPages(): Promise<void> {
    if (!this.pdfDoc) return;
  
    if (this.isRendering) {
      this.rerenderPending = true;
      return;
    }
  
    this.isRendering = true;
  
    try {
      do {
        this.rerenderPending = false;
      
        for (let i = 0; i < this.pdfDoc.numPages; i++) {
          await this.renderPage(i + 1, i);
        }
      } while (this.rerenderPending);
    } finally {
      this.isRendering = false;
    }
  }

  private async renderPage(pageNum: number, index: number): Promise<void> {
    if (!this.pdfDoc) return;

    const canvasId = `pdf-canvas-${this.instanceId}-${index}`;
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;

    if (!canvas) return;

    const page = await this.pdfDoc.getPage(pageNum);

    // Obtener el tamaño original de la página
    const baseViewport = page.getViewport({ scale: 1 });

    const container = this.scrollContainer.nativeElement;
    const containerWidth = container.clientWidth;

    const styles = getComputedStyle(container);
    const paddingLeft = parseFloat(styles.paddingLeft) || 0;
    const paddingRight = parseFloat(styles.paddingRight) || 0;

    const availableWidth = Math.max(
      containerWidth - paddingLeft - paddingRight,
      1
    );

    // Escala necesaria para que la página ocupe el ancho disponible
    const fitScale = availableWidth / baseViewport.width;

    // El zoom del usuario multiplica el ajuste al ancho
    const scale = fitScale * this.zoom();

    const viewport = page.getViewport({ scale });

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    await page.render({
      canvasContext: ctx,
      viewport
    }).promise;
  }
  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    clearTimeout(this.resizeTimer);
  }
}