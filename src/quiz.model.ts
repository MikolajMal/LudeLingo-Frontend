import { QuizItem } from "./quiz-item.model";

export type QuizLanguageCode = 'EN' | 'PL'; 

export interface Quiz{
    languageCode: QuizLanguageCode;
    quizItems: QuizItem[];
}