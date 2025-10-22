import type { Answer } from "./GrammarQuestion";

export interface NumberQuestion {
  id: number;
  number: string;
  correctAnswer: string;
  wrongAnswer: string;
}

export interface NumberQuestionDTO {
  number: string,
  answers: Answer[]
}