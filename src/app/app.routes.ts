import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './pages/login/login.component';
import { QuizComponent } from './pages/quiz/quiz.component';
import { ResultComponent } from './pages/result/result.component';

export const routes: Routes = [
{ path: 'login', component: LoginComponent },
{ path: 'quiz', component: QuizComponent, canActivate: [authGuard] },
{ path: 'result', component: ResultComponent, canActivate: [authGuard] },
{ path: '', pathMatch: 'full', redirectTo: 'login' },
{ path: '**', redirectTo: 'login' }
];
