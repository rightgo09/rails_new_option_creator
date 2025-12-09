import { RailsOptions } from './options';

export interface Quiz {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  hints?: string[];
  answer: Partial<RailsOptions>;
}

export interface QuizResult {
  quiz: Quiz;
  userAnswer: RailsOptions;
  isCorrect: boolean;
  correctFields: string[];
  incorrectFields: { field: string; expected: unknown; actual: unknown }[];
}

export type QuizState = 'selecting' | 'answering' | 'result';
