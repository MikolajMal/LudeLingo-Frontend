import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'llf-quiz-summary',
  imports: [RouterLink],
  templateUrl: './quiz-summary.component.html',
  styleUrl: './quiz-summary.component.css',
})
export class QuizSummaryComponent {
  score = input.required<number>();
  retry = output();

  onRetry(){
    this.retry.emit();
  }
}
