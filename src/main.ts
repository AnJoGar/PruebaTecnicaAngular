import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { provideStore } from '@ngrx/store';
import { provideState } from '@ngrx/store';
import { favoritesReducer } from './app/state/favoritos/reducer';
import { provideStoreDevtools } from '@ngrx/store-devtools';

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...(appConfig.providers ?? []),

    // Store raíz explícito (recomendado)
provideState('favorites', favoritesReducer),
    

    // Devtools
    provideStoreDevtools({
      maxAge: 25,
      logOnly: false
    }),
  ]
});
