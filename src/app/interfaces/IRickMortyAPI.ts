import { Observable } from 'rxjs';

export interface IRickMortyAPI {
  loadMore(params?: any): Observable<any>;
  resetPagination(): void;
  listCharacters(params: any): Observable<any>;
  loadDetails(character: any): Observable<any>;
  
}
