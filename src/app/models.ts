export interface Question {
  id: string;
  codigo?: string | null;
  tema?: string | null;
  subtema?: string | null;
  subsubtema?: string | null;
  pregunta: string;
  opciones: string[];
  justificacion?: string | null;
  referencia?: string | null;
  pdfUrl?: string | null;
}

export interface Quiz {
  id: string;
  total: number;
  preguntas: Question[];
}

export interface QuizResult {
  quizId: string;
  userId: string;
  score: number;              // % entero (redondeado por el backend)
  correctas: number;
  total: number;
  aprobado: boolean;
  porTema: { tema: string; aciertos: number; total: number }[];
  review: any[];              // si luego quieres, tipamos esto
}
