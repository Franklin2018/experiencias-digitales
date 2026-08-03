import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Challenge,
  Question,
  AnswerOption,
  CreateChallengeDto,
  UpdateChallengeDto,
  CreateQuestionDto,
  UpdateQuestionDto,
  CreateAnswerOptionDto,
  UpdateAnswerOptionDto,
  ReorderItem,
  ValidateAnswerDto,
  ValidateAnswerResponse,
  ResolveChallengeDto,
  ResolveResult,
} from '../models/challenge.model';

interface ApiResponse<T> {
  data: T;
  success?: boolean;
  message?: string;
  timestamp?: string;
}

@Injectable({ providedIn: 'root' })
export class ChallengeService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  readonly challenges = signal<Challenge[]>([]);
  readonly questions = signal<Question[]>([]);
  readonly answerOptions = signal<AnswerOption[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  // ===================== CHALLENGES =====================

  loadChallenges(): void {
    this.loading.set(true);
    this.error.set(null);
    this.http
      .get<ApiResponse<Challenge[]>>(`${this.apiUrl}/challenges`)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => this.challenges.set(res.data || []),
        error: (err) => {
          this.error.set(err.error?.message || 'Error al cargar desafíos');
          this.challenges.set([]);
        },
      });
  }

  getChallengeById(id: string): Promise<Challenge> {
    return new Promise((resolve, reject) => {
      this.http.get<ApiResponse<Challenge>>(`${this.apiUrl}/challenges/${id}`).subscribe({
        next: (res) => resolve(res.data),
        error: (err) => reject(err.error?.message || 'Error al obtener desafío'),
      });
    });
  }

  createChallenge(dto: CreateChallengeDto): Promise<Challenge> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<Challenge>>(`${this.apiUrl}/challenges`, dto).subscribe({
        next: (res) => {
          this.challenges.update((list) => [...list, res.data]);
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al crear desafío'),
      });
    });
  }

  updateChallenge(id: string, dto: UpdateChallengeDto): Promise<Challenge> {
    return new Promise((resolve, reject) => {
      this.http.put<ApiResponse<Challenge>>(`${this.apiUrl}/challenges/${id}`, dto).subscribe({
        next: (res) => {
          this.challenges.update((list) =>
            list.map((c) => (c.id === id ? res.data : c))
          );
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al actualizar desafío'),
      });
    });
  }

  patchChallenge(id: string, dto: Partial<UpdateChallengeDto>): Promise<Challenge> {
    return new Promise((resolve, reject) => {
      this.http.patch<ApiResponse<Challenge>>(`${this.apiUrl}/challenges/${id}`, dto).subscribe({
        next: (res) => {
          this.challenges.update((list) =>
            list.map((c) => (c.id === id ? res.data : c))
          );
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al actualizar desafío'),
      });
    });
  }

  deleteChallenge(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.delete<void>(`${this.apiUrl}/challenges/${id}`).subscribe({
        next: () => {
          this.challenges.update((list) => list.filter((c) => c.id !== id));
          resolve();
        },
        error: (err) => reject(err.error?.message || 'Error al eliminar desafío'),
      });
    });
  }

  // ===================== QUESTIONS =====================

  loadQuestions(): void {
    this.loading.set(true);
    this.error.set(null);
    this.http
      .get<ApiResponse<Question[]>>(`${this.apiUrl}/challenges/questions`)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => this.questions.set(res.data || []),
        error: (err) => {
          this.error.set(err.error?.message || 'Error al cargar preguntas');
          this.questions.set([]);
        },
      });
  }

  getQuestionById(id: string): Promise<Question> {
    return new Promise((resolve, reject) => {
      this.http.get<ApiResponse<Question>>(`${this.apiUrl}/challenges/questions/${id}`).subscribe({
        next: (res) => resolve(res.data),
        error: (err) => reject(err.error?.message || 'Error al obtener pregunta'),
      });
    });
  }

  createQuestion(dto: CreateQuestionDto): Promise<Question> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<Question>>(`${this.apiUrl}/challenges/questions`, dto).subscribe({
        next: (res) => {
          this.questions.update((list) => [...list, res.data]);
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al crear pregunta'),
      });
    });
  }

  updateQuestion(id: string, dto: UpdateQuestionDto): Promise<Question> {
    return new Promise((resolve, reject) => {
      this.http.put<ApiResponse<Question>>(`${this.apiUrl}/challenges/questions/${id}`, dto).subscribe({
        next: (res) => {
          this.questions.update((list) =>
            list.map((q) => (q.id === id ? res.data : q))
          );
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al actualizar pregunta'),
      });
    });
  }

  patchQuestion(id: string, dto: Partial<UpdateQuestionDto>): Promise<Question> {
    return new Promise((resolve, reject) => {
      this.http.patch<ApiResponse<Question>>(`${this.apiUrl}/challenges/questions/${id}`, dto).subscribe({
        next: (res) => {
          this.questions.update((list) =>
            list.map((q) => (q.id === id ? res.data : q))
          );
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al actualizar pregunta'),
      });
    });
  }

  deleteQuestion(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.delete<void>(`${this.apiUrl}/challenges/questions/${id}`).subscribe({
        next: () => {
          this.questions.update((list) => list.filter((q) => q.id !== id));
          resolve();
        },
        error: (err) => reject(err.error?.message || 'Error al eliminar pregunta'),
      });
    });
  }

  reorderQuestions(items: ReorderItem[]): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.patch<ApiResponse<boolean>>(`${this.apiUrl}/challenges/questions/reorder`, items).subscribe({
        next: () => {
          this.questions.update((list) => {
            const map = new Map(items.map((i) => [i.id, i.order]));
            return list
              .map((q) => ({ ...q, order: map.get(q.id) ?? q.order }))
              .sort((a, b) => a.order - b.order);
          });
          resolve();
        },
        error: (err) => reject(err.error?.message || 'Error al reordenar preguntas'),
      });
    });
  }

  // ===================== ANSWER OPTIONS =====================

  loadAnswerOptions(): void {
    this.loading.set(true);
    this.error.set(null);
    this.http
      .get<ApiResponse<AnswerOption[]>>(`${this.apiUrl}/challenges/answer-options`)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => this.answerOptions.set(res.data || []),
        error: (err) => {
          this.error.set(err.error?.message || 'Error al cargar opciones');
          this.answerOptions.set([]);
        },
      });
  }

  getAnswerOptionById(id: string): Promise<AnswerOption> {
    return new Promise((resolve, reject) => {
      this.http.get<ApiResponse<AnswerOption>>(`${this.apiUrl}/challenges/answer-options/${id}`).subscribe({
        next: (res) => resolve(res.data),
        error: (err) => reject(err.error?.message || 'Error al obtener opción'),
      });
    });
  }

  createAnswerOption(dto: CreateAnswerOptionDto): Promise<AnswerOption> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<AnswerOption>>(`${this.apiUrl}/challenges/answer-options`, dto).subscribe({
        next: (res) => {
          this.answerOptions.update((list) => [...list, res.data]);
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al crear opción'),
      });
    });
  }

  updateAnswerOption(id: string, dto: UpdateAnswerOptionDto): Promise<AnswerOption> {
    return new Promise((resolve, reject) => {
      this.http.put<ApiResponse<AnswerOption>>(`${this.apiUrl}/challenges/answer-options/${id}`, dto).subscribe({
        next: (res) => {
          this.answerOptions.update((list) =>
            list.map((o) => (o.id === id ? res.data : o))
          );
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al actualizar opción'),
      });
    });
  }

  patchAnswerOption(id: string, dto: Partial<UpdateAnswerOptionDto>): Promise<AnswerOption> {
    return new Promise((resolve, reject) => {
      this.http.patch<ApiResponse<AnswerOption>>(`${this.apiUrl}/challenges/answer-options/${id}`, dto).subscribe({
        next: (res) => {
          this.answerOptions.update((list) =>
            list.map((o) => (o.id === id ? res.data : o))
          );
          resolve(res.data);
        },
        error: (err) => reject(err.error?.message || 'Error al actualizar opción'),
      });
    });
  }

  deleteAnswerOption(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.delete<void>(`${this.apiUrl}/challenges/answer-options/${id}`).subscribe({
        next: () => {
          this.answerOptions.update((list) => list.filter((o) => o.id !== id));
          resolve();
        },
        error: (err) => reject(err.error?.message || 'Error al eliminar opción'),
      });
    });
  }

  reorderAnswerOptions(items: ReorderItem[]): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.patch<ApiResponse<boolean>>(`${this.apiUrl}/challenges/answer-options/reorder`, items).subscribe({
        next: () => {
          this.answerOptions.update((list) => {
            const map = new Map(items.map((i) => [i.id, i.order]));
            return list
              .map((o) => ({ ...o, order: map.get(o.id) ?? o.order }))
              .sort((a, b) => a.order - b.order);
          });
          resolve();
        },
        error: (err) => reject(err.error?.message || 'Error al reordenar opciones'),
      });
    });
  }

  // ===================== BUSINESS LOGIC =====================

  validateAnswer(challengeId: string, dto: ValidateAnswerDto): Promise<ValidateAnswerResponse> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<ValidateAnswerResponse>>(`${this.apiUrl}/challenges/${challengeId}/validate-answer`, dto).subscribe({
        next: (res) => resolve(res.data),
        error: (err) => reject(err.error?.message || 'Error al validar respuesta'),
      });
    });
  }

  resolveChallenge(challengeId: string, dto: ResolveChallengeDto): Promise<ResolveResult> {
    return new Promise((resolve, reject) => {
      this.http.post<ApiResponse<ResolveResult>>(`${this.apiUrl}/challenges/${challengeId}/resolve`, dto).subscribe({
        next: (res) => resolve(res.data),
        error: (err) => reject(err.error?.message || 'Error al resolver desafío'),
      });
    });
  }

  // ===================== HELPERS =====================

  findByContentId(contentId: string): Challenge | undefined {
    return this.challenges().find((c) => c.contentId === contentId);
  }

  findQuestionsByChallengeId(challengeId: string): Question[] {
    return this.questions().filter((q) => q.challengeId === challengeId).sort((a, b) => a.order - b.order);
  }

  findOptionsByQuestionId(questionId: string): AnswerOption[] {
    return this.answerOptions().filter((o) => o.questionId === questionId).sort((a, b) => a.order - b.order);
  }
}
