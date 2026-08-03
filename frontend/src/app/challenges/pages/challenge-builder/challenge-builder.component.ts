import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ChallengeService } from '../../services/challenge.service';
import { ContentService } from '../../../contents/services/content.service';
import {
  Challenge,
  ChallengeType,
  Question,
  AnswerOption,
  CreateQuestionDto,
  CreateAnswerOptionDto,
  ReorderItem,
  ResolveResult,
} from '../../models/challenge.model';

interface LocalQuestion {
  id: string;
  statement: string;
  order: number;
  isNew: boolean;
  options: LocalOption[];
}

interface LocalOption {
  id: string;
  text: string;
  isCorrect: boolean;
  order: number;
  isNew: boolean;
}

@Component({
  selector: 'app-challenge-builder',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="challenge-builder">
      <!-- Header -->
      <div class="builder-header">
        <a [routerLink]="['/panel/experiences', experienceId, 'contents']" class="btn-back">
          ← Volver a administrar experiencia
        </a>
        <h1>🏆 Constructor de desafío</h1>
        <p class="subtitle">Configura las preguntas y respuestas para desbloquear este contenido</p>
      </div>

      <!-- Loading -->
      <div *ngIf="loading()" class="loading-state">
        <div class="spinner"></div>
        <p>Cargando desafío...</p>
      </div>

      <!-- Error -->
      <div *ngIf="error()" class="alert alert-error">
        {{ error() }}
        <button class="btn-retry" (click)="reload()">Reintentar</button>
      </div>

      <div *ngIf="!loading() && !error()" class="builder-body">
        <!-- Configuración general -->
        <div class="section-card">
          <h3>Configuración del desafío</h3>
          <div class="form-group">
            <label for="challengeDescription">Descripción (opcional)</label>
            <textarea
              id="challengeDescription"
              [(ngModel)]="description"
              placeholder="Describe el propósito del desafío..."
              rows="3"
              maxlength="500"
              class="form-textarea"></textarea>
            <div class="char-count">{{ description.length }} / 500</div>
          </div>
        </div>

        <!-- Preguntas -->
        <div class="section-card">
          <div class="section-header-row">
            <h3>Preguntas</h3>
            <button class="btn btn-primary btn-sm" (click)="addQuestion()" [disabled]="saving()">
              + Añadir pregunta
            </button>
          </div>

          <div *ngIf="questions().length === 0" class="empty-state-small">
            <p>Aún no hay preguntas. Añade la primera para comenzar.</p>
          </div>

          <div class="questions-list">
            <div
              *ngFor="let question of questions(); let qi = index"
              class="question-card"
              [class.simulator-active]="simulatorMode() && qi === currentSimQuestionIndex()">

              <div class="question-header">
                <div class="question-number">Pregunta {{ qi + 1 }}</div>
                <div class="question-actions">
                  <button class="action-btn" (click)="moveQuestion(qi, -1)" [disabled]="qi === 0 || saving()" title="Subir">▲</button>
                  <button class="action-btn" (click)="moveQuestion(qi, 1)" [disabled]="qi === questions().length - 1 || saving()" title="Bajar">▼</button>
                  <button class="action-btn danger" (click)="removeQuestion(qi)" [disabled]="saving()" title="Eliminar">🗑</button>
                </div>
              </div>

              <div class="form-group">
                <label>Enunciado</label>
                <input
                  type="text"
                  [(ngModel)]="question.statement"
                  placeholder="Escribe la pregunta..."
                  maxlength="500"
                  class="form-input"
                  [disabled]="simulatorMode()" />
              </div>

              <!-- Opciones -->
              <div class="options-section">
                <div class="options-header">
                  <span class="options-label">Opciones de respuesta</span>
                  <span class="options-hint">Máx. 5 — Marca 1 correcta</span>
                </div>

                <div class="options-list">
                  <div
                    *ngFor="let option of question.options; let oi = index"
                    class="option-row"
                    [class.correct-option]="option.isCorrect">

                    <div class="option-correct-toggle">
                      <button
                        class="correct-btn"
                        [class.active]="option.isCorrect"
                        (click)="setCorrectOption(question, oi)"
                        [disabled]="simulatorMode()"
                        title="{{ option.isCorrect ? 'Correcta' : 'Marcar como correcta' }}">
                        {{ option.isCorrect ? '✓' : '○' }}
                      </button>
                    </div>

                    <input
                      type="text"
                      [(ngModel)]="option.text"
                      placeholder="Opción {{ oi + 1 }}"
                      maxlength="200"
                      class="form-input option-input"
                      [disabled]="simulatorMode()" />

                    <div class="option-actions">
                      <button class="action-btn" (click)="moveOption(question, oi, -1)" [disabled]="oi === 0 || saving() || simulatorMode()" title="Subir">▲</button>
                      <button class="action-btn" (click)="moveOption(question, oi, 1)" [disabled]="oi === question.options.length - 1 || saving() || simulatorMode()" title="Bajar">▼</button>
                      <button class="action-btn danger" (click)="removeOption(question, oi)" [disabled]="question.options.length <= 2 || saving() || simulatorMode()" title="Eliminar">🗑</button>
                    </div>
                  </div>
                </div>

                <button
                  *ngIf="question.options.length < 5"
                  class="btn btn-secondary btn-sm btn-add-option"
                  (click)="addOption(question)"
                  [disabled]="simulatorMode()">
                  + Añadir opción
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Simulador -->
        <div class="section-card simulator-card" *ngIf="simulatorMode()">
          <h3>🧪 Simulador</h3>
          <p class="simulator-subtitle">Responde como lo haría el destinatario</p>

          <div *ngIf="simResult()" class="sim-result" [class.success]="simResult()!.isCompleted" [class.fail]="!simResult()!.isCompleted">
            <div class="sim-result-icon">{{ simResult()!.isCompleted ? '🎉' : '❌' }}</div>
            <div class="sim-result-text">
              <strong>{{ simResult()!.isCompleted ? '¡Desafío superado!' : 'Desafío no superado' }}</strong>
              <span>Acertaste {{ simResult()!.correctCount }} de {{ simResult()!.totalQuestions }} preguntas</span>
            </div>
          </div>

          <div *ngIf="!simResult()" class="sim-questions">
            <div *ngFor="let q of questions(); let qi = index" class="sim-question">
              <p class="sim-question-text">{{ qi + 1 }}. {{ q.statement }}</p>
              <div class="sim-options">
                <button
                  *ngFor="let opt of q.options; let oi = index"
                  class="sim-option"
                  [class.selected]="simAnswers()[qi] === opt.id"
                  (click)="selectSimAnswer(qi, opt.id)">
                  {{ opt.text }}
                </button>
              </div>
            </div>
          </div>

          <div class="sim-actions">
            <button *ngIf="!simResult()" class="btn btn-primary" (click)="runSimulation()" [disabled]="!canRunSimulation()">
              Verificar respuestas
            </button>
            <button class="btn btn-secondary" (click)="exitSimulator()">
              {{ simResult() ? 'Cerrar resultado' : 'Salir del simulador' }}
            </button>
          </div>
        </div>

        <!-- Footer actions -->
        <div class="builder-footer">
          <div class="form-error" *ngIf="saveError()">{{ saveError() }}</div>
          <div class="footer-actions">
            <button
              class="btn btn-secondary"
              (click)="toggleSimulator()"
              [disabled]="questions().length === 0 || saving()">
              {{ simulatorMode() ? 'Editar desafío' : '🧪 Probar desafío' }}
            </button>
            <button
              class="btn btn-primary btn-save"
              [disabled]="saving() || simulatorMode()"
              (click)="saveChallenge()">
              {{ saving() ? 'Guardando...' : '💾 Guardar desafío' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./challenge-builder.component.css']
})
export class ChallengeBuilderComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly challengeService = inject(ChallengeService);
  private readonly contentService = inject(ContentService);

  experienceId = '';
  contentId = '';
  challengeId: string | null = null;

  description = '';
  questions = signal<LocalQuestion[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  saving = signal(false);
  saveError = signal<string | null>(null);

  // Simulator
  simulatorMode = signal(false);
  simAnswers = signal<Record<number, string>>({});
  simResult = signal<ResolveResult | null>(null);
  currentSimQuestionIndex = signal(0);

  ngOnInit(): void {
    this.experienceId = this.route.snapshot.paramMap.get('id') || '';
    this.contentId = this.route.snapshot.paramMap.get('contentId') || '';

    if (!this.experienceId || !this.contentId) {
      this.router.navigate(['/panel/experiences']);
      return;
    }

    this.loadChallenge();
  }

  reload(): void {
    this.loadChallenge();
  }

  private async loadChallenge(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      // Cargar todos los challenges para encontrar el de este content
      await new Promise<void>((resolve) => {
        this.challengeService.loadChallenges();
        // Esperar un poco para que el signal se actualice
        setTimeout(resolve, 300);
      });

      const challenge = this.challengeService.findByContentId(this.contentId);

      if (challenge) {
        this.challengeId = challenge.id;
        this.description = challenge.description || '';

        // Cargar preguntas y opciones
        this.challengeService.loadQuestions();
        this.challengeService.loadAnswerOptions();

        await new Promise<void>((resolve) => setTimeout(resolve, 300));

        const questions = this.challengeService.findQuestionsByChallengeId(challenge.id);
        const localQuestions: LocalQuestion[] = questions.map((q) => ({
          id: q.id,
          statement: q.statement,
          order: q.order,
          isNew: false,
          options: this.challengeService.findOptionsByQuestionId(q.id).map((o) => ({
            id: o.id,
            text: o.text,
            isCorrect: o.isCorrect,
            order: o.order,
            isNew: false,
          })),
        }));

        this.questions.set(localQuestions);
      } else {
        // No existe challenge, empezar vacío
        this.challengeId = null;
        this.description = '';
        this.questions.set([]);
      }
    } catch (err: any) {
      this.error.set(err || 'Error al cargar el desafío');
    } finally {
      this.loading.set(false);
    }
  }

  // ===================== QUESTIONS =====================

  addQuestion(): void {
    const list = this.questions();
    const newQuestion: LocalQuestion = {
      id: 'new-' + Date.now(),
      statement: '',
      order: list.length,
      isNew: true,
      options: [
        { id: 'new-opt-' + Date.now() + '-1', text: '', isCorrect: false, order: 0, isNew: true },
        { id: 'new-opt-' + Date.now() + '-2', text: '', isCorrect: false, order: 1, isNew: true },
      ],
    };
    this.questions.set([...list, newQuestion]);
  }

  removeQuestion(index: number): void {
    const list = [...this.questions()];
    list.splice(index, 1);
    // Reordenar
    list.forEach((q, i) => (q.order = i));
    this.questions.set(list);
  }

  moveQuestion(index: number, direction: number): void {
    const list = [...this.questions()];
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= list.length) return;

    const temp = list[index];
    list[index] = list[newIndex];
    list[newIndex] = temp;

    list.forEach((q, i) => (q.order = i));
    this.questions.set(list);
  }

  // ===================== OPTIONS =====================

  addOption(question: LocalQuestion): void {
    if (question.options.length >= 5) return;
    question.options = [
      ...question.options,
      {
        id: 'new-opt-' + Date.now(),
        text: '',
        isCorrect: false,
        order: question.options.length,
        isNew: true,
      },
    ];
    this.questions.set([...this.questions()]);
  }

  removeOption(question: LocalQuestion, optionIndex: number): void {
    if (question.options.length <= 2) return;
    const opts = [...question.options];
    opts.splice(optionIndex, 1);
    // Reordenar
    opts.forEach((o, i) => (o.order = i));
    // Si eliminamos la correcta, no hay correcta
    question.options = opts;
    this.questions.set([...this.questions()]);
  }

  moveOption(question: LocalQuestion, optionIndex: number, direction: number): void {
    const opts = [...question.options];
    const newIndex = optionIndex + direction;
    if (newIndex < 0 || newIndex >= opts.length) return;

    const temp = opts[optionIndex];
    opts[optionIndex] = opts[newIndex];
    opts[newIndex] = temp;

    opts.forEach((o, i) => (o.order = i));
    question.options = opts;
    this.questions.set([...this.questions()]);
  }

  setCorrectOption(question: LocalQuestion, optionIndex: number): void {
    question.options.forEach((o, i) => {
      o.isCorrect = i === optionIndex;
    });
    this.questions.set([...this.questions()]);
  }

  // ===================== SIMULATOR =====================

  toggleSimulator(): void {
    if (this.simulatorMode()) {
      this.exitSimulator();
    } else {
      this.simulatorMode.set(true);
      this.simAnswers.set({});
      this.simResult.set(null);
    }
  }

  exitSimulator(): void {
    this.simulatorMode.set(false);
    this.simAnswers.set({});
    this.simResult.set(null);
  }

  selectSimAnswer(questionIndex: number, optionId: string): void {
    this.simAnswers.update((map) => ({ ...map, [questionIndex]: optionId }));
  }

  canRunSimulation(): boolean {
    const qCount = this.questions().length;
    const answers = this.simAnswers();
    return qCount > 0 && Object.keys(answers).length === qCount;
  }

  async runSimulation(): Promise<void> {
    if (!this.canRunSimulation()) return;
    if (!this.challengeId) {
      this.saveError.set('Guarda el desafío primero antes de probarlo.');
      return;
    }

    const answers = this.questions().map((q, i) => ({
      questionId: q.id,
      optionId: this.simAnswers()[i],
    }));

    try {
      const result = await this.challengeService.resolveChallenge(this.challengeId, { answers });
      this.simResult.set(result);
    } catch (err: any) {
      this.saveError.set(err || 'Error al verificar respuestas');
    }
  }

  // ===================== SAVE =====================

  async saveChallenge(): Promise<void> {
    this.saveError.set(null);
    this.saving.set(true);

    try {
      // Validaciones
      if (this.questions().length === 0) {
        this.saveError.set('El desafío debe tener al menos una pregunta.');
        return;
      }

      for (let i = 0; i < this.questions().length; i++) {
        const q = this.questions()[i];
        if (!q.statement.trim()) {
          this.saveError.set(`La pregunta ${i + 1} no tiene enunciado.`);
          return;
        }
        if (q.options.length < 2) {
          this.saveError.set(`La pregunta ${i + 1} debe tener al menos 2 opciones.`);
          return;
        }
        const hasCorrect = q.options.some((o) => o.isCorrect);
        if (!hasCorrect) {
          this.saveError.set(`La pregunta ${i + 1} debe tener una opción correcta marcada.`);
          return;
        }
        for (let j = 0; j < q.options.length; j++) {
          if (!q.options[j].text.trim()) {
            this.saveError.set(`La opción ${j + 1} de la pregunta ${i + 1} está vacía.`);
            return;
          }
        }
      }

      // Crear o actualizar challenge
      let challenge: Challenge;
      if (!this.challengeId) {
        challenge = await this.challengeService.createChallenge({
          type: ChallengeType.QUESTIONS,
          description: this.description.trim() || undefined,
          contentId: this.contentId,
        });
        this.challengeId = challenge.id;
      } else {
        challenge = await this.challengeService.updateChallenge(this.challengeId, {
          description: this.description.trim() || undefined,
        });
      }

      // Sincronizar preguntas
      for (const q of this.questions()) {
        let questionId = q.id;
        if (q.isNew) {
          const created = await this.challengeService.createQuestion({
            statement: q.statement.trim(),
            order: q.order,
            challengeId: challenge.id,
          });
          questionId = created.id;
          q.id = created.id;
          q.isNew = false;
        } else {
          await this.challengeService.updateQuestion(questionId, {
            statement: q.statement.trim(),
            order: q.order,
          });
        }

        // Sincronizar opciones
        for (const o of q.options) {
          if (o.isNew) {
            await this.challengeService.createAnswerOption({
              text: o.text.trim(),
              isCorrect: o.isCorrect,
              order: o.order,
              questionId: questionId,
            });
            o.isNew = false;
          } else {
            await this.challengeService.updateAnswerOption(o.id, {
              text: o.text.trim(),
              isCorrect: o.isCorrect,
              order: o.order,
            });
          }
        }
      }

      // Redirigir
      this.router.navigate(['/panel/experiences', this.experienceId, 'contents']);
    } catch (err: any) {
      this.saveError.set(err || 'Error al guardar el desafío.');
    } finally {
      this.saving.set(false);
    }
  }
}
