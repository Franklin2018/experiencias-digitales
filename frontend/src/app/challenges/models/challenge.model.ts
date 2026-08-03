export enum ChallengeType {
  QUESTIONS = 'questions',
  CONDITION = 'condition',
}

export interface AnswerOption {
  id: string;
  text: string;
  isCorrect: boolean;
  order: number;
  questionId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Question {
  id: string;
  statement: string;
  order: number;
  challengeId: string;
  options: AnswerOption[];
  createdAt: string;
  updatedAt: string;
}

export interface Challenge {
  id: string;
  type: ChallengeType;
  description: string | null;
  contentId: string;
  questions: Question[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateChallengeDto {
  type?: ChallengeType;
  description?: string;
  contentId: string;
}

export interface UpdateChallengeDto {
  type?: ChallengeType;
  description?: string;
}

export interface CreateQuestionDto {
  statement: string;
  order?: number;
  challengeId: string;
}

export interface UpdateQuestionDto {
  statement?: string;
  order?: number;
}

export interface CreateAnswerOptionDto {
  text: string;
  isCorrect?: boolean;
  order?: number;
  questionId: string;
}

export interface UpdateAnswerOptionDto {
  text?: string;
  isCorrect?: boolean;
  order?: number;
}

export interface ReorderItem {
  id: string;
  order: number;
}

export interface ValidateAnswerDto {
  questionId: string;
  optionId: string;
}

export interface ValidateAnswerResponse {
  isCorrect: boolean;
}

export interface ResolveChallengeDto {
  answers: { questionId: string; optionId: string }[];
}

export interface ResolveResult {
  isCompleted: boolean;
  correctCount: number;
  totalQuestions: number;
}
