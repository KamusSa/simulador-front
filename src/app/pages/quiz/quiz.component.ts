import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule], // <- NgIf/NgFor
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss'],
})
export class QuizComponent {
  loading = true;
  Q?: any;               // { id, total, preguntas: [...] }
  idx = 0;               // índice de la pregunta actual
  answers: Record<string, number> = {}; // questionId -> opción elegida

  constructor(private api: ApiService) {}

  ngOnInit() {
    // 1 sola llamada: pedimos el quiz completo
    this.api.getQuiz({ count: 20, full: true }).subscribe({
      next: (quiz) => {
        this.Q = quiz;
        this.loading = false;
        // seguridad por si el backend regresó total mal calculado
        if (this.Q && Array.isArray(this.Q.preguntas)) {
          this.Q.total = this.Q.preguntas.length;
        }
      },
      error: () => (this.loading = false),
    });
  }

  // Pregunta actual
  get QQ() {
    if (!this.Q || !this.Q.preguntas?.length) return undefined;
    return this.Q.preguntas[this.idx];
  }

  // UI helpers
  select(i: number) {
    const q = this.QQ;
    if (!q) return;
    this.answers[q.id] = i;
  }
  isSelected(i: number) {
    const q = this.QQ;
    return !!q && this.answers[q.id] === i;
  }
  hasPrev() { return this.idx > 0; }
  hasNext() { return !!this.Q && this.idx < (this.Q.total ?? 0) - 1; }
  prev()    { if (this.hasPrev()) this.idx--; }
  next()    { if (this.hasNext()) this.idx++; }

  // A, B, C, D...
  char(i: number) { return String.fromCharCode(65 + i); }

  // Enviar respuestas
  finish() {
    if (!this.Q) return;
    const payload = {
      quizId: this.Q.id,
      userId: 'anon',
      respuestas: this.answers,
    };
    this.api.grade(payload).subscribe((res) => {
      console.log('Resultado', res);
      // aquí puedes navegar a /result si ya tienes esa página
    });
  }
}
