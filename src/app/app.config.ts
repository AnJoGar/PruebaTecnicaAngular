import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection, inject } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { InMemoryCache } from '@apollo/client';
import { provideState, provideStore } from '@ngrx/store';
import { favoritesReducer } from './state/favoritos/reducer';
import { RickMortyAPI } from './servicios/rickmorty.token';
export const appConfig: ApplicationConfig = {
  providers: [CommonModule,
    provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes), provideClientHydration(withEventReplay()), provideHttpClient(),
    
        { 
      provide: RickMortyAPI, 
      useValue: 'https://rickandmortyapi.com/api' 
    },
    
    provideApollo(() => {
        const httpLink = inject(HttpLink);
        return {
            link: httpLink.create({
                uri: 'https://rickandmortyapi.com/graphql',
            }),
            cache: new InMemoryCache(),
        };
    }), provideStore(), // ✔ feature (favorites)
    provideState('favorites', favoritesReducer),]
};
