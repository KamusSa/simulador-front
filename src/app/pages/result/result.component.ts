import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { QuizResult } from '../../models';

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.scss'],
})
export class ResultComponent {
  R: QuizResult | null;

  constructor(router: Router) {
    this.R = (router.getCurrentNavigation()?.extras.state as any)?.['result'] ?? null;
  }

  keys<T extends object>(o: T): (keyof T)[] {
    return Object.keys(o) as (keyof T)[];
  }
}
