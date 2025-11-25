import { Component, EventEmitter, Inject, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Observable, of } from 'rxjs';

import { BehaviorSubject, combineLatest, debounceTime, distinctUntilChanged, startWith, switchMap, catchError } from 'rxjs';
import { Rickmorty } from '../../servicios/rickmorty';
import { Character, FavoritesService } from '../../servicios/favoritos';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { map, take, tap } from 'rxjs/operators';
import { FavoritesNgrxService } from '../../servicios/favoritos-ngrx.service';

import { ResaltarDirective } from '../../Directivas/resaltar';
import { ResaltarBusquedas } from '../../pipes/resaltar_búsquedas';
import { IRickMortyAPI } from '../../interfaces/IRickMortyAPI';
import { RickMortyAPI } from '../../servicios/rickmorty.token';
@Component({
  selector: 'app-lista',
  imports: [CommonModule,
    ReactiveFormsModule, ResaltarDirective, ResaltarBusquedas],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista {
  @Output() selectCharacter = new EventEmitter<any>();
  @Output() charactersLoaded = new EventEmitter<Character[]>();
  page$ = new BehaviorSubject<number>(1);

page = 1;
pageSize = 10;  
  constructor(
    private service: Rickmorty,
    public favNgrxService: FavoritesNgrxService,
   //  @Inject(RickMortyAPI) private service: IRickMortyAPI,
  ) { }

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
characters$ = combineLatest([
  this.form.valueChanges.pipe(
    startWith(this.form.value),
    debounceTime(300),
    distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b))
  ),
  this.page$
]).pipe(
  switchMap(([f, page]) =>
    this.service.listCharacters({
      page,
      name: f.name ?? '',
      species: f.species ?? ''
    }).pipe(
      tap(data => {
        this.charactersLoaded.emit(data.results || []);
      }),
      catchError(err => {
        console.warn('listCharacters error:', err);
        this.charactersLoaded.emit([]); // emitir vacío si falla
        return of({ results: [], info: { pages: 0, count: 0 } });
      })
    )
  )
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
