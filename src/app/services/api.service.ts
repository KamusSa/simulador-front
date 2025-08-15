import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

export interface GetQuizParams {
  count?: number;
  full?: boolean;           // si es true el backend devuelve el quiz completo (preguntas incluidas)
  temas?: string[];
  subtemas?: string[];
  units?: string[];
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  // soporta distintas keys que hayas usado en environment
  private base =
    (environment as any).apiBaseUrl ||
    (environment as any).apiBaseURL ||
    (environment as any).apiBase ||
    'http://localhost:8080/api';

  /** GET /api/quiz  (puedes pasar count, full, filtros, etc.) */
  getQuiz(params?: GetQuizParams): Observable<any> {
    let query = new HttpParams();

    if (params?.count != null) query = query.set('count', String(params.count));
    if (params?.full)         query = query.set('full', '1');

    params?.temas?.forEach((t)     => t && (query = query.append('temas', t)));
    params?.subtemas?.forEach((s)  => s && (query = query.append('subtemas', s)));
    params?.units?.forEach((u)     => u && (query = query.append('units', u)));

    return this.http.get<any>(`${this.base}/quiz`, { params: query });
  }

  /** POST /api/quiz  (envía respuestas para calificar) */
  grade(payload: any): Observable<any> {
    // payload: { quizId: string; userId?: string; respuestas: Record<questionId, index> }
    return this.http.post<any>(`${this.base}/quiz`, payload);
  }
}
