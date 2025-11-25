import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';
export interface Character {
  id: number;
  name: string;
  image?: string;
  species?: string;
}
@Injectable({ providedIn: 'root' })
export class FavoritesService {

  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private fav = new BehaviorSubject<Character[]>(
    this.isBrowser
      ? (JSON.parse(localStorage.getItem('favoriteList') || '[]') as Character[])
      : []
  );

  favorite$: Observable<Character[]> = this.fav.asObservable();

  addFavorite(character: Character) {
    const list = this.fav.value;

    if (list.some(c => c.id === character.id)) return;

    const updated = [...list, character];

    if (this.isBrowser) {
      localStorage.setItem('favoriteList', JSON.stringify(updated));
    }

    this.fav.next(updated);
  }

  get favorite(): Character[] {
    return this.fav.value;
  }

  removeFavorite(c: Character): void {
    this.fav.next(this.favorite.filter(f => f.id !== c.id)); // emite nueva referencia
  }
  isFavorite(id: number): boolean {
    return this.fav.value.some(f => f.id === id);
  }


}
