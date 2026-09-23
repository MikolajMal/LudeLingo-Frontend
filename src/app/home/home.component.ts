import { Component } from '@angular/core';
import { QuizComponent } from '../quiz/quiz.component';

@Component({
  selector: 'llf-home',
  imports: [QuizComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
