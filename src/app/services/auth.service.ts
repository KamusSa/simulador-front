import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
const KEY = 'sim.userId';

@Injectable({ providedIn: 'root' })
export class AuthService {
private _userId$ = new BehaviorSubject<string | null>(localStorage.getItem(KEY));
userId$ = this._userId$.asObservable();
get userId(){ return this._userId$.value; }
  isLogged(){ return !!this._userId$.value; }
  login(id: string){ localStorage.setItem(KEY, id); this._userId$.next(id); }
  logout(){ localStorage.removeItem(KEY); this._userId$.next(null); }
}
