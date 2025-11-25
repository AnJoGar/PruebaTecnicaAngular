import { InjectionToken } from '@angular/core';
import { IRickMortyAPI } from '../interfaces/IRickMortyAPI';

export const RickMortyAPI = new InjectionToken<IRickMortyAPI>('RickMortyAPI');
