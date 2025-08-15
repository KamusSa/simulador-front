import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { catchError, of, shareReplay } from 'rxjs';

import { ApiService } from '../../services/api.service';
import { Catalog } from '../../models';

@Component({
  selector: 'app-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './selector.component.html',
  styleUrls: ['./selector.component.scss'],
})
export class SelectorComponent implements OnInit {
  // inyectamos el servicio como siempre
  constructor(private api: ApiService) {}

  // la declaramos, pero no la inicializamos aquí para no usar `this.api` antes de tiempo
  catalog$!: import('rxjs').Observable<Catalog>;

  ngOnInit(): void {
    this.catalog$ = this.api.getCatalog().pipe(
      shareReplay(1),
      catchError(err => {
        console.error('Error cargando catálogo', err);
        // devolvemos un catálogo vacío para que el template no falle
        return of({ themes: [] } as Catalog);
      })
    );
  }

  // --- tus handlers existentes (no los toco) ---
  toggleTheme(id: string, checked: boolean) {
    // tu lógica aquí
  }

  toggleSubtopic(id: string, checked: boolean) {
    // tu lógica aquí
  }

  toggleUnit(id: string, checked: boolean) {
    // tu lógica aquí
  }
}
