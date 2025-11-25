import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FavoritesState } from './state';
import { Character } from '../../servicios/favoritos';

export const selectFavoritesState =
    createFeatureSelector<FavoritesState>('favorites');

export const selectFavorites = createSelector(
    selectFavoritesState,
    (state: FavoritesState) => state.favorites
);

// Selector con props y TIPOS EXPLÍCITOS
export const isFavoriteSelector = createSelector(
    selectFavorites,
    (favorites: Character[], props: { id: number }) => {
        console.log("CHECK FAVORITES", favorites, "ID:", props.id);
        return favorites.some(f => +f.id === +props.id);
    }
);
