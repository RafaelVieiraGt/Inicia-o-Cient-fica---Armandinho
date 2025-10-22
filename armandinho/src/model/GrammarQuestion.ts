export interface Answer {
  text: string;
  isCorrect: boolean;
}

export interface Question {
  imageSrc: string;
  answers: Answer[];
}

export interface GrammarQuestions {
  questions: Question[];
}