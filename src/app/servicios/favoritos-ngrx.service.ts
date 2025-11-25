import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { addFavorite, removeFavorite } from '../state/favoritos/actions';
import { selectFavorites, isFavoriteSelector } from '../state/favoritos/selectors';
import { Character } from './favoritos';
import { FavoritesState } from '../state/favoritos/state';

@Injectable({ providedIn: 'root' })
export class FavoritesNgrxService {

  favorites$: Observable<Character[]>;

  constructor(private store: Store<{ favorites: FavoritesState }>) {

    this.favorites$ = this.store.select(selectFavorites);
    console.log('[FavoritesNgrxService] Servicio inicializado');
  }

  add(character: Character) {
    console.log('[FavoritesNgrxService] add() →', character);
    this.store.dispatch(addFavorite({ character }));
  }

  remove(id: number) {
    console.log('[FavoritesNgrxService] remove() →', id);
    this.store.dispatch(removeFavorite({ id }));
  }

  isFavorite(id: number): Observable<boolean> {
    console.log('[FavoritesNgrxService] isFavorite() →', id);
    return this.store.select(isFavoriteSelector, { id });
  }

}
