import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Quiz } from '../models';

@Injectable({ providedIn: 'root' })
export class QuizStateService {
  private _quiz$ = new BehaviorSubject<Quiz | null>(null);
  quiz$ = this._quiz$.asObservable();
  private _answers = new Map<string, number>(); // questionId -> 0..3
  private _marks = new Set<string>();           // “marcadas para revisar”

  setQuiz(q: Quiz){ this._quiz$.next(q); this._answers.clear(); this._marks.clear(); }
  get quiz(){ return this._quiz$.value; }

  select(qid: string, opt: number){ this._answers.set(qid, opt); }
  answerOf(qid: string){ return this._answers.get(qid); }
  isAnswered(qid: string){ return this._answers.has(qid); }

  toggleMark(qid: string){ this._marks.has(qid) ? this._marks.delete(qid) : this._marks.add(qid); }
  isMarked(qid: string){ return this._marks.has(qid); }

  answersRecord(){ const r: Record<string, number> = {}; for (const [k,v] of this._answers) r[k]=v; return r; }
  answeredCount(){ return this._answers.size; }
  total(){ return this.quiz?.preguntas.length ?? 0; }
  progress(){ const t=this.total(); return t? Math.round((this.answeredCount()/t)*100):0; }
}
