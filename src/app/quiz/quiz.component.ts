import { Component, computed, signal, Signal } from '@angular/core';
import { QuizService } from '../quiz.service';
import { Quiz } from '../../quiz.model';
import { QuizItemComponent } from '../quiz-item/quiz-item.component';
import { QuizSummaryComponent } from '../quiz-summary/quiz-summary.component';

@Component({
  selector: 'llf-quiz',
  imports: [QuizItemComponent, QuizSummaryComponent],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css',
})
export class QuizComponent {
  quiz = signal<Quiz | undefined>(undefined);
  currentQuestionIndex = signal<number>(0);
  currentQuizQuestion = computed(() => {
    const quiz = this.quiz();
    const index = this.currentQuestionIndex();
    return quiz?.quizItems[index];
  });
  questionNumber = computed(() => this.currentQuestionIndex() + 1);
  questionCount = computed(() => this.quiz()?.quizItems.length ?? 0);
  questionAnswered: boolean = false;
  totalScore: number = 0;

  constructor(private quizService: QuizService) {
    this.quiz.set(this.quizService.getQuizSignal()());
  }

  handleAnswer(isAnswerCorrect: boolean) {
    this.questionAnswered = true;
    if (isAnswerCorrect){
      this.totalScore++;
    }
  }

  nextQuestion() {
    this.questionAnswered = false;
    this.currentQuestionIndex.update(i => i + 1);
  }

  retry(){
    this.currentQuestionIndex.set(0);
    this.totalScore = 0;
    this.questionAnswered = false;
    
    this.quiz.update(q => this.quizService.getQuizSignal()());
  }
}
