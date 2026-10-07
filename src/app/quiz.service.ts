import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Injectable, Signal } from '@angular/core';
import { Quiz } from '../quiz.model';

@Injectable({
  providedIn: 'root',
})
export class QuizService {
  private readonly amountOfQuestions = 5;
  private readonly amountOfAnswersPerQuestion = 4;

  private resource: HttpResourceRef<Quiz | undefined> = httpResource(() => `/api/quiz?amountOfQuestions=${this.amountOfQuestions}&amountOfAnswersPerQuestion=${this.amountOfAnswersPerQuestion}`);

  getQuizSignal(){
    this.resource.reload();
    return this.resource.value;
  }
}