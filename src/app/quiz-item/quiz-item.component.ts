import { Component, effect, input, output } from '@angular/core';
import { QuizItem } from '../../quiz-item.model';
import { NgClass } from '@angular/common';

@Component({
  selector: 'llf-quiz-item',
  imports: [NgClass],
  templateUrl: './quiz-item.component.html',
  styleUrl: './quiz-item.component.css',
})
export class QuizItemComponent {
  quizItem = input.required<QuizItem | undefined>();
  answeredCorrectly = output<boolean>(); 
  selectedAnswer: string | null = null;
  isQuestionAnswered: boolean = false;

  constructor(){
    effect(() => {
      const newQuestion = this.quizItem();
      this.isQuestionAnswered = false;
      this.selectedAnswer = null;
    });
  }
  
  onSelectedAnswer(answer: string | undefined) {
    if (answer && !this.isQuestionAnswered) {
      this.selectedAnswer = answer;
      this.answeredCorrectly.emit(this.isAnswerCorrect(answer));
      this.isQuestionAnswered = true;
    }
  }

  getAnswerSelectedClasses(answer: string | undefined) {
    return {
      'answer-correct': this.isQuestionAnswered && this.isAnswerCorrect(answer),
      'answer-wrong': this.isQuestionAnswered && this.isAnswerSelected(answer) && !this.isAnswerCorrect(answer),
      'answer-neutral': this.isQuestionAnswered && !this.isAnswerSelected(answer),
      'answer-button': !this.isQuestionAnswered
    };
  }

  isAnswerCorrect = (answer: string | undefined): boolean => answer === this.quizItem()?.answer;

  isAnswerSelected = (answer: string | undefined): boolean => this.selectedAnswer === answer;
}