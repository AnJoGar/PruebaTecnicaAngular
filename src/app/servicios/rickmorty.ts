import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, forkJoin, defer } from 'rxjs';
import { map, shareReplay, switchMap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { finalize } from 'rxjs/operators';
import { IRickMortyAPI } from '../interfaces/IRickMortyAPI';
@Injectable({
  providedIn: 'root',
})
export class Rickmorty  implements IRickMortyAPI{

  private apiUrl = `${environment.endpoint}/api`;

  private currentPage = 1;     // Página actual
  private isLoading = false;   //Bloquea múltiples cargas simultáneas
  private allCharacters: any[] = []; //Acumulador de resultados

  constructor(private http: HttpClient) { }

  // ============================
  //   CARGA PROGRESIVA
  // ============================
  loadMore(params?: any): Observable<any> {

    if (this.isLoading) return of(this.allCharacters);

    this.isLoading = true;

    const qp = new URLSearchParams();

    qp.set('page', this.currentPage.toString());

    if (params?.name) qp.set('name', params.name);
    if (params?.species) qp.set('species', params.species);

    return this.http.get<any>(`${this.apiUrl}/character/?${qp.toString()}`)
      .pipe(
        map(res => {
          this.allCharacters.push(...res.results);
          this.currentPage++;
          return this.allCharacters;
        }),
        finalize(() => (this.isLoading = false))
      );
  }

  resetPagination() {
    this.currentPage = 1;
    this.allCharacters = [];
  }


  listCharacters(params: any): Observable<any> {
    const qp = new URLSearchParams();
    if (params.page) qp.set('page', params.page);
    if (params.name) qp.set('name', params.name);
    if (params.species) qp.set('species', params.species);

    return this.http.get(`${this.apiUrl}/character/?${qp.toString()}`);
  }

  getByUrl(url: string): Observable<any> {
    if (!url) return of(null);
    return this.http.get(url);
  }

  loadDetails(character: any): Observable<any> {
    const origin$ = this.getByUrl(character.origin?.url);
    const location$ = this.getByUrl(character.location?.url);
    const episodeUrl = character.episode?.[0] ?? null;
    const episode$ = episodeUrl ? this.getByUrl(episodeUrl) : of(null);

    return forkJoin({
      origin: origin$,
      location: location$,
      episode: episode$
    });
  }
}
