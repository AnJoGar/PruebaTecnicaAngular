import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { provideStore } from '@ngrx/store';
import { provideState } from '@ngrx/store';
import { favoritesReducer } from './app/state/favoritos/reducer';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { RickMortyAPI } from './app/servicios/rickmorty.token';
import { RickMortyGraphQLService } from './app/servicios/RickMortyGraphQLService';

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...(appConfig.providers ?? []),

    // Store raíz explícito (recomendado)
provideState('favorites', favoritesReducer),
    
{
   provide: RickMortyAPI,
      useClass: RickMortyGraphQLService
},   
    // Devtools
    provideStoreDevtools({
      maxAge: 25,
      logOnly: false
    }),
  ]
});
