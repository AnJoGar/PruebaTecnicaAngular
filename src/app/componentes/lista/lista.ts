import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import {  Observable, of } from 'rxjs';

import { BehaviorSubject, combineLatest, debounceTime, distinctUntilChanged, startWith, switchMap,catchError  } from 'rxjs';
import { Rickmorty } from '../../servicios/rickmorty';
import { Character, FavoritesService } from '../../servicios/favoritos';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { take, tap } from 'rxjs/operators';
import {  FavoritesNgrxService  } from '../../servicios/favoritos-ngrx.service';

import { ResaltarDirective } from '../../Directivas/resaltar';
import {ResaltarBusquedas  } from '../../pipes/resaltar_búsquedas';
@Component({
  selector: 'app-lista',
  imports: [  CommonModule,
    ReactiveFormsModule, ResaltarDirective, ResaltarBusquedas],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista {
 @Output() selectCharacter = new EventEmitter<any>();
@Output() charactersLoaded = new EventEmitter<Character[]>();
page$ = new BehaviorSubject<number>(1);
  constructor(
    private service: Rickmorty,
  
     public favNgrxService: FavoritesNgrxService
  ) {}

form = new FormGroup({
    name: new FormControl(''),
    species: new FormControl('')
  });

  // LOAD MORE TRIGGER
  // ------------------------------
  loadMore$ = new BehaviorSubject<void>(undefined);

  // ------------------------------
  // REACCIONA A CAMBIO DE FILTROS
  // ------------------------------
  filters$ = this.form.valueChanges.pipe(
    startWith(this.form.value),
    debounceTime(300),
    distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b))
  );
  

  characters$ = combineLatest([this.filters$, this.loadMore$]).pipe(
  switchMap(([filters]) => {
    console.log('🔵 Filtros recibidos:', filters);

    this.service.resetPagination();

    return this.service.loadMore({
      name: filters?.name ?? '',
      species: filters?.species ?? ''
    }).pipe(

      tap(list => {
        console.log('🟢 Resultados acumulados recibidos:', list);
        this.charactersLoaded.emit(list);
      }),

      catchError(err => {
        console.error('🔴 Error en loadMore:', err);
        this.charactersLoaded.emit([]);
        return of([]);
      })
    );
  })
);

  loadMore() {
    this.loadMore$.next();
    console.log("🟧 BOTÓN LOAD MORE");
  }
  changePage(p: number) {
    this.page$.next(p);
  }

  select(c: any) {
    this.selectCharacter.emit(c);
  }



isFav(id: number): Observable<boolean> {
  return this.favNgrxService.isFavorite(id);
}


removeFav(c: any, event: Event) {
  event.stopPropagation();
  this.favNgrxService.remove(c.id);
}
setFavRedux(c: any, e: Event) {
  e.stopPropagation();
  console.log('setFavRedux ejecutado para:', c);   // <-- Log inicial

  this.favNgrxService.isFavorite(c.id)
    .pipe(take(1))
    .subscribe(isFav => {
      console.log('isFavorite result:', isFav);   // <-- Log del observable

      if (isFav) {
        console.log('Removiendo de favoritos:', c.id);
        this.favNgrxService.remove(c.id);
      } else {
        console.log('Agregando a favoritos:', c);
        this.favNgrxService.add(c);
      }
    });
}

}
