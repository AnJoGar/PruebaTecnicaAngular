import { Character } from '../../servicios/favoritos';

export interface FavoritesState {
  favorites: Character[];
}

export const initialState: FavoritesState = {
  favorites: []
};
