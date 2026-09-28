import { Component, ElementRef, Input, OnChanges, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

const BARS = 56;

@Component({
  selector: 'app-audio-player',
  standalone: true, // si tu proyecto es anterior a Angular 14, quita esto y declara el componente en tu NgModule
  imports: [CommonModule],
  templateUrl: './audio-player.component.html',
  styleUrls: ['./audio-player.component.css'],
})
export class AudioPlayerComponent implements OnChanges, OnDestroy {
  @Input() src = '';
  @Input() title?: string;   // opcional: nombre del archivo
  @Input() format?: string;  // opcional: mp3, wav, ogg...
  @ViewChild('audio', { static: true }) audioRef!: ElementRef<HTMLAudioElement>;

  bars: number[] = [];
  speeds = [1, 1.25, 1.5, 2];
  speedIdx = 0;
  playing = false;
  ready = false;
  error = false;
  current = 0;
  duration = 0;

  volume = 1;
  muted = false;
  showVolume = false;

  get volumeIcon(): 'off' | 'low' | 'high' {
    if (this.muted || this.volume === 0) return 'off';
    return this.volume < 0.5 ? 'low' : 'high';
  }
  
  toggleMute(): void {
    const a = this.audioRef.nativeElement;
    a.muted = !a.muted;
    this.muted = a.muted;
  }
  
  setVolume(v: number): void {
    const a = this.audioRef.nativeElement;
    this.volume = v;
    a.volume = v;
    a.muted = v === 0;
    this.muted = a.muted;
  }

  get progress(): number { return this.duration ? this.current / this.duration : 0; }
  get displayTitle(): string { return this.title?.replace(/\.[^/.]+$/, '') || 'Audio'; }
  get badge(): string { return (this.format || '').replace('audio/', '').toUpperCase(); }

  ngOnChanges(): void {
    this.ready = false; this.error = false; this.current = 0; this.duration = 0; this.playing = false;
    this.bars = this.fakeBars(this.src);
    this.loadPeaks(this.src);
  }

  ngOnDestroy(): void { this.audioRef.nativeElement.pause(); }

  toggle(): void {
    const a = this.audioRef.nativeElement;
    a.paused ? a.play().catch(() => (this.error = true)) : a.pause();
  }

  skip(sec: number): void {
    const a = this.audioRef.nativeElement;
    a.currentTime = Math.max(0, Math.min(this.duration, a.currentTime + sec));
  }

  cycleSpeed(): void {
    this.speedIdx = (this.speedIdx + 1) % this.speeds.length;
    this.audioRef.nativeElement.playbackRate = this.speeds[this.speedIdx];
  }

  seek(e: MouseEvent): void {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    this.audioRef.nativeElement.currentTime = ((e.clientX - r.left) / r.width) * this.duration;
  }

  onKey(e: KeyboardEvent): void {
    if (e.key === 'ArrowRight') { this.skip(5); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { this.skip(-5); e.preventDefault(); }
  }

  onMeta(): void {
    this.duration = this.audioRef.nativeElement.duration || 0;
    this.ready = true;
  }

  fmt(s: number): string {
    if (!isFinite(s)) return '--:--';
    const m = Math.floor(s / 60), r = Math.floor(s % 60);
    return `${m}:${r < 10 ? '0' : ''}${r}`;
  }

  // Forma de onda pseudo-aleatoria pero estable para cada archivo.
  private fakeBars(seed: string): number[] {
    let h = 0;
    for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0;
    return Array.from({ length: BARS }, (_, i) => {
      h = (h * 1664525 + 1013904223) | 0;
      return 0.22 + 0.5 * Math.abs(Math.sin(i * 0.45)) + 0.28 * ((Math.abs(h) % 100) / 100);
    });
  }

  // Intenta obtener la onda real; si falla (CORS, archivo enorme...) se queda la simulada.
  private async loadPeaks(src: string): Promise<void> {
    if (!src) return;
    try {
      const res = await fetch(src);
      const size = Number(res.headers.get('content-length') || 0);
      if (size > 20 * 1024 * 1024) return;
      const ctx = new AudioContext();
      const buf = await ctx.decodeAudioData(await res.arrayBuffer());
      ctx.close();
      if (src !== this.src) return;
      const data = buf.getChannelData(0), step = Math.floor(data.length / BARS);
      const peaks = Array.from({ length: BARS }, (_, i) => {
        let max = 0;
        for (let j = i * step; j < (i + 1) * step; j += 50) max = Math.max(max, Math.abs(data[j]));
        return max;
      });
      const top = Math.max(...peaks) || 1;
      this.bars = peaks.map(p => Math.max(0.12, p / top));
    } catch { /* se mantiene la onda simulada */ }
  }
}