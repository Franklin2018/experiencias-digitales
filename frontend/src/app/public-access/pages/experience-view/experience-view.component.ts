import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PublicAccessService } from '../../services/public-access.service';
import { ShareModalComponent } from '../../../shared/components/share-modal/share-modal.component';
import { ShareContentSelectorComponent } from '../../components/share-content-selector/share-content-selector.component';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PdfViewerComponent } from '../../../shared/components/pdf-viewer/pdf-viewer.component';
import { AudioPlayerComponent } from '../../../shared/components/audio-player/audio-player.component';

interface Sender { id: string; name: string; email: string | null; }
interface Recipient { id: string; name: string; email: string | null; }
interface Experience { id: string; name: string; slug: string; description: string | null; eventDate: string | null; status: string; sender?: Sender; experienceRecipients?: Array<{ recipient?: Recipient }>; contents?: Content[]; }
interface Message { id: string; title?: string; text?: string; }
interface AnswerOption { id: string; text: string; isCorrect: boolean; order: number; }
interface Question { id: string; statement: string; order: number; options: AnswerOption[]; }
interface Challenge { id: string; type: string; description: string | null; questions: Question[]; }
interface Task { id: string; context: string; status: 'pending' | 'accepted'; contentId: string; acceptedAt?: string | null; }
interface FileItem { id: string; name: string; type: string; url: string; format?: string; }
interface Content { id: string; name: string; title?: string | null; description?: string | null; type: 'letter' | 'video' | 'recognition' | 'time_capsule'; order: number; message?: Message | null; challenge?: Challenge | null; task?: Task | null; files?: FileItem[]; }
interface ExperienceProgress { contents: Record<string, { unlocked: boolean; viewed: boolean }>; challengesSolved: string[]; tasksAccepted: string[]; completed: boolean; }
type ViewState = 'menu' | 'message' | 'challenge' | 'task' | 'content' | 'completed' | 'lockModal' | 'selecting' | 'description';

@Component({
  selector: 'app-experience-view',
  standalone: true,
  imports: [CommonModule, RouterModule, ShareModalComponent, ShareContentSelectorComponent, PdfViewerComponent, AudioPlayerComponent],
  templateUrl: './experience-view.component.html',
  styleUrls: ['./experience-view.component.css']
})
export class ExperienceViewComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly publicAccess = inject(PublicAccessService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly pdfUrlCache = new Map<string, SafeResourceUrl>();

  slug = '';
  experience = signal<Experience | null>(null);
  contents = signal<Content[]>([]);
  viewState = signal<ViewState>('menu');
  currentContent = signal<Content | null>(null);
  lockModalContent = signal<Content | null>(null);
  currentQuestionIndex = signal(0);
  selectedOptionId = signal<string | null>(null);
  challengeResult = signal<{ correct: boolean; message: string } | null>(null);
  taskError = signal<string | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  shareModalOpen = signal(false);
  shareSlug = signal<string | undefined>(undefined);
  shareSelectorOpen = signal(false);
  selectableContents = signal<Array<{ id: string; name: string; type: 'letter' | 'video' | 'recognition' | 'time_capsule'; description: string; illustrationUrl: string; selected: boolean }>>([]);
  selectorSaving = signal(false);

  ngOnInit(): void {
    this.slug = this.route.snapshot.paramMap.get('slug') || '';
    if (!this.slug) { this.router.navigate(['/']); return; }
    this.loadExperience();
  }

  private loadExperience(): void {
    this.loading.set(true); this.error.set(null);
    this.publicAccess.getPublicExperience(this.slug)
      .then((data: Experience) => {
        this.experience.set(data);
        this.contents.set((data.contents || []).sort((a, b) => a.order - b.order));
        this.loading.set(false);
        this.viewState.set(this.checkCompletion(false) ? 'completed' : 'menu');
      })
      .catch((err) => { this.error.set(err); this.loading.set(false); });
  }

  private getStorageKey(): string { return `experience_progress_${this.slug}`; }
  private getProgress(): ExperienceProgress {
    try { const raw = localStorage.getItem(this.getStorageKey()); if (raw) return JSON.parse(raw); } catch { /* empty */ }
    return { contents: {}, challengesSolved: [], tasksAccepted: [], completed: false };
  }
  private saveProgress(progress: ExperienceProgress): void { localStorage.setItem(this.getStorageKey(), JSON.stringify(progress)); }

  isContentUnlocked(content: Content): boolean {
    const progress = this.getProgress();
    if (progress.contents[content.id]?.unlocked) return true;
    if (!content.challenge && !content.task) return true;
    const challengeSolved = content.challenge ? progress.challengesSolved.includes(content.challenge.id) : false;
    const taskAccepted = content.task ? (content.task.status === 'accepted' || progress.tasksAccepted.includes(content.task.id)) : false;
    if (content.challenge && content.task) return challengeSolved || taskAccepted;
    if (content.challenge) return challengeSolved;
    if (content.task) return taskAccepted;
    return true;
  }
  isContentViewed(content: Content): boolean { return this.getProgress().contents[content.id]?.viewed || false; }
  private unlockContent(contentId: string): void { const p = this.getProgress(); p.contents[contentId] = { ...p.contents[contentId], unlocked: true }; this.saveProgress(p); }
  private markContentAsViewed(contentId: string): void { const p = this.getProgress(); p.contents[contentId] = { ...p.contents[contentId], viewed: true }; this.saveProgress(p); }
  private markChallengeAsSolved(challengeId: string): void { const p = this.getProgress(); if (!p.challengesSolved.includes(challengeId)) { p.challengesSolved.push(challengeId); this.saveProgress(p); } }
  private markTaskAsAccepted(taskId: string): void { const p = this.getProgress(); if (!p.tasksAccepted.includes(taskId)) { p.tasksAccepted.push(taskId); this.saveProgress(p); } }

  private checkCompletion(save: boolean = true): boolean {
    const progress = this.getProgress();
    const contents = this.contents();
    if (contents.length === 0) return false;
    const allViewed = contents.every(c => progress.contents[c.id]?.viewed === true);
    if (allViewed && save && !progress.completed) { progress.completed = true; this.saveProgress(progress); this.publicAccess.completeExperience(this.slug).catch(() => {}); }
    return allViewed;
  }

  getSafePdfUrl(file: FileItem): SafeResourceUrl {
    const key = file.id || file.url;
    if (!this.pdfUrlCache.has(key)) {
      this.pdfUrlCache.set(key, this.sanitizer.bypassSecurityTrustResourceUrl(this.getFileUrl(file)));
    }
    return this.pdfUrlCache.get(key)!;
  }

  goToMenu(): void { this.viewState.set('menu'); }
  goToNextContent(): void {
    const contents = this.contents(); const current = this.currentContent();
    if (!current) { this.goToMenu(); return; }
    this.markContentAsViewed(current.id);
    const currentIndex = contents.findIndex(c => c.id === current.id);
    if (currentIndex === -1) { this.goToMenu(); return; }
    const nextIndex = currentIndex + 1;
    if (nextIndex < contents.length) { this.selectContent(nextIndex); } else { this.checkCompletion(true); this.viewState.set('completed'); }
  }

  selectContent(index: number): void {
    const content = this.contents()[index]; if (!content) return;
    if (!this.isContentUnlocked(content)) { this.lockModalContent.set(content); this.viewState.set('lockModal'); return; }
    this.currentContent.set(content); this.currentQuestionIndex.set(0); this.selectedOptionId.set(null); this.challengeResult.set(null); this.taskError.set(null);
    if (content.message?.text) { this.viewState.set('message'); } else { this.goToContentPreview(); }
  }
  closeLockModal(): void { this.lockModalContent.set(null); this.viewState.set('menu'); }
  startUnlockFromModal(type?: 'challenge' | 'task'): void {
    const content = this.lockModalContent(); if (!content) return;
    this.lockModalContent.set(null); this.currentContent.set(content); this.currentQuestionIndex.set(0); this.selectedOptionId.set(null); this.challengeResult.set(null); this.taskError.set(null);
    if (type === 'challenge' && content.challenge) { this.viewState.set('challenge'); }
    else if (type === 'task' && content.task) { this.viewState.set('task'); }
    else if (content.challenge) { this.viewState.set('challenge'); }
    else if (content.task) { this.viewState.set('task'); }
    else { this.goToContentPreview(); }
  }
afterMessage(): void {
  const content = this.currentContent();
  if (!content) return;

  this.markContentAsViewed(content.id);

  const contents = this.contents();
  const currentIndex = contents.findIndex(c => c.id === content.id);

  if (currentIndex === contents.length - 1) {
    this.checkCompletion(true);
    this.viewState.set('completed');
    return;
  }

  this.goToMenu();
}
  private showContentMedia(): void { 
     this.viewState.set('content'); 
     const content = this.currentContent(); 
      if (content){
       this.unlockContent(content.id);
       this.markContentAsViewed(content.id);
      } 
  }
  private goToContentPreview(): void {
      const content = this.currentContent();
      if (!content) { this.showContentMedia(); return; }
      const hasFiles = !!(content.files && content.files.length > 0);
      if (hasFiles && content.description) {
        this.viewState.set('description');
      } else {
        this.showContentMedia();
    }
  }
  viewUnlockedContent(): void {
    this.showContentMedia();
  }

    goToNextOrComplete(): void {
    const contents = this.contents();
    const current = this.currentContent();

    if (!current) {
      this.goToMenu();
      return;
    }

    const currentIndex = contents.findIndex(c => c.id === current.id);

    if (currentIndex === -1) {
      this.goToMenu();
      return;
    }

    const isLastContent = currentIndex === contents.length - 1;

    if (isLastContent) {
      this.checkCompletion(true);
      this.viewState.set('completed');
      return;
    }

    this.goToMenu();
  }

  selectOption(optionId: string): void { this.selectedOptionId.set(optionId); }
  submitAnswer(): void {
    const content = this.currentContent(); const challenge = content?.challenge; if (!challenge) return;
    const question = challenge.questions[this.currentQuestionIndex()]; if (!question) return;
    const selected = this.selectedOptionId(); if (!selected) { this.challengeResult.set({ correct: false, message: 'Selecciona una opción' }); return; }
    const correctOption = question.options.find(o => o.isCorrect);
    if (correctOption?.id === selected) {
      const nextIndex = this.currentQuestionIndex() + 1;
      if (nextIndex >= challenge.questions.length) { this.markChallengeAsSolved(challenge.id); this.unlockContent(content!.id); this.challengeResult.set({ correct: true, message: '¡Desafío superado!' }); setTimeout(() => this.goToContentPreview(), 1500); }
      else { this.currentQuestionIndex.set(nextIndex); this.selectedOptionId.set(null); this.challengeResult.set({ correct: true, message: '¡Correcto! Siguiente pregunta...' }); setTimeout(() => this.challengeResult.set(null), 1200); }
    } else { this.challengeResult.set({ correct: false, message: 'Respuesta incorrecta, intenta de nuevo' }); this.selectedOptionId.set(null); }
  }
  skipChallenge(): void { const content = this.currentContent(); if (content?.task) { this.viewState.set('task'); } else { this.goToMenu(); } }
  async acceptTask(): Promise<void> {
    const content = this.currentContent(); const task = content?.task; if (!task) return;
    this.taskError.set(null);
    try { await this.publicAccess.acceptTask(task.id); this.markTaskAsAccepted(task.id); this.unlockContent(content!.id); this.goToContentPreview(); }
    catch (err: any) { this.taskError.set(err || 'Error al aceptar el reto'); }
  }
  cancelTask(): void { this.goToMenu(); }
  async shareContent(): Promise<void> {
    const content = this.currentContent(); const exp = this.experience(); if (!exp) return;
    const title = content ? `${exp.name} - ${content.name}` : exp.name;
    const text = content ? `Mira este detalle de ${exp.sender?.name || 'alguien especial'} 💝` : `Descubre esta experiencia creada por ${exp.sender?.name || 'alguien especial'} 💝`;
    const url = `${window.location.origin}/x/${exp.slug}`;
    if (navigator.share) { try { await navigator.share({ title, text, url }); } catch { /* empty */ } }
    else { try { await navigator.clipboard.writeText(url); alert('Enlace copiado al portapapeles'); } catch { /* empty */ } }
  }

  shareExperience(): void {
    const exp = this.experience(); const contents = this.contents();
    if (!exp || contents.length === 0) return;
    const items = contents.map(c => ({ id: c.id, name: c.name, type: c.type, description: this.getContentSubtitle(c), illustrationUrl: this.getIllustrationUrl(c), selected: false }));
    this.selectableContents.set(items); this.shareSelectorOpen.set(true);
  }
  closeShareSelector(): void { this.shareSelectorOpen.set(false); }
  async onSelectionConfirmed(contentIds: string[]): Promise<void> {
    const exp = this.experience(); if (!exp) return;
    this.selectorSaving.set(true);
    try { const publication = await this.publicAccess.saveSharedContents(exp.id, contentIds); this.shareSlug.set(publication.shareSlug); this.shareSelectorOpen.set(false); this.shareModalOpen.set(true); }
    catch (err: any) { alert(err || 'Error al guardar la selección'); }
    finally { this.selectorSaving.set(false); }
  }
  onSelectionCancelled(): void { this.shareSelectorOpen.set(false); }
  closeShareModal(): void { this.shareModalOpen.set(false); }

  get viewedCount(): number { return this.contents().filter(c => this.isContentViewed(c)).length; }
  get totalContents(): number { return this.contents().length; }
  get progressPercent(): number { if (this.totalContents === 0) return 0; return Math.round((this.viewedCount / this.totalContents) * 100); }
  recipient(): Recipient | null { const exp = this.experience(); if (!exp?.experienceRecipients?.length) return null; return exp.experienceRecipients[0].recipient || null; }
  getFileUrl(file: FileItem): string { return file.url || ''; }
  isImage(file: FileItem): boolean { return file.type?.includes('image') || file.format?.includes('jpg') || file.format?.includes('png') || file.format?.includes('webp') || false; }
  isPdf(file: FileItem): boolean { return file.type?.includes('pdf') || file.format?.includes('pdf') || false; }
  isVideo(file: FileItem): boolean { return !this.isAudio(file) && (file.type?.includes('video') || file.format?.includes('mp4') || file.format?.includes('webm') || false); }
  isAudio(file: FileItem): boolean { return file.type?.includes('audio') || ['mp3','wav','ogg','m4a','aac','weba','opus'].some(f => file.format?.toLowerCase().includes(f)) || false; }
  contentTypeIcon(type: string): string { const icons: Record<string, string> = { letter: '✉️', video: '🎬', recognition: '🏆', time_capsule: '⏳' }; return icons[type] || '📄'; }
  getLockType(content: Content): string { if (content.challenge && content.task) return 'desafío o reto'; if (content.challenge) return 'desafío'; if (content.task) return 'reto'; return ''; }
  getContentVisualType(content: Content): string { if (content.message?.text) return 'letter'; if (content.files && content.files.length > 0) { if (content.files.some(f => this.isVideo(f))) return 'video'; if (content.files.some(f => this.isImage(f))) return 'photo'; if (content.files.some(f => this.isAudio(f))) return 'audio'; if (content.files.some(f => this.isPdf(f))) return 'pdf'; } return 'letter'; }
  getIllustrationUrl(content: Content): string { const type = this.getContentVisualType(content); const map: Record<string, string> = { letter: 'assets/images/illustrations/illustration-letter.png', video: 'assets/images/illustrations/illustration-video.png', photo: 'assets/images/illustrations/illustration-photo.png', audio: 'assets/images/illustrations/illustration-audio.png', pdf: 'assets/images/illustrations/ilustration-pdf.png' }; return map[type] || 'assets/images/illustrations/illustration-letter.png'; }
  getContentDescription(content: Content): string { const type = this.getContentVisualType(content); const map: Record<string, string> = { letter: 'Unas palabras que vienen desde el corazón.', video: 'Un video lleno de momentos inolvidables.', photo: 'Fotos que cuentan nuestra historia.', audio: 'Una canción que dice lo que las palabras no pueden.', pdf: 'Un documento especial.' }; return map[type] || 'Un detalle especial para ti.'; }
  getContentSubtitle(content: Content): string {
    if (content.message?.text) {
      return content.message.title || this.getContentDescription(content);
    }
    return content.title || this.getContentDescription(content);
  }
  getContentStatus(content: Content): string { if (!this.isContentUnlocked(content)) return 'locked'; if (this.isContentViewed(content)) return 'unlocked'; return 'ready'; }
  getContentStatusLabel(content: Content): string { if (!this.isContentUnlocked(content)) return '🔒 Bloqueado'; if (this.isContentViewed(content)) return '✅ Desbloqueado'; return '✨ Listo para ver'; }
}
