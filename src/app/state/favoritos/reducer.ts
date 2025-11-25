import { createReducer, on } from '@ngrx/store';
import { initialState } from './state';
import { addFavorite, removeFavorite } from './actions';

export const favoritesReducer = createReducer(
  initialState,

  on(addFavorite, (state, { character }) => {
    console.log('[Reducer] ADD FAVORITE action recibida →', character);

    if (state.favorites.some(c => c.id === character.id)) {
      console.log('[Reducer] Ya existe en favoritos, no se agrega.');
      return state;
    }

    const newState = {
      ...state,
      favorites: [...state.favorites, character]
    };

    console.log('[Reducer] Nuevo estado →', newState);
    return newState;
  }),

  on(removeFavorite, (state, { id }) => {
    console.log('[Reducer] REMOVE FAVORITE action recibida →', id);

    const newState = {
      ...state,
      favorites: state.favorites.filter(c => c.id !== id)
    };

    console.log('[Reducer] Nuevo estado →', newState);
    return newState;
  })
);

