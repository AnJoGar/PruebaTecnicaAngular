import { HttpClient } from "@angular/common/http";
import { IRickMortyAPI } from "../interfaces/IRickMortyAPI";
import { finalize, map, Observable, of } from "rxjs";
import { Injectable } from "@angular/core";
import { gql } from "@apollo/client";
import { Apollo } from "apollo-angular";

@Injectable({ providedIn: 'root' })
export class RickMortyGraphQLService implements IRickMortyAPI {

  private graphqlUrl = 'https://rickandmortyapi.com/graphql';

  private currentPage = 1;
  private isLoading = false;
  private allCharacters: any[] = [];

  constructor(private http: HttpClient,private apollo: Apollo) {}

  loadMore(params?: any): Observable<any> {

    if (this.isLoading) return of(this.allCharacters);
    this.isLoading = true;

    const query = `
      query ($page: Int, $name: String) {
        characters(page: $page, filter: { name: $name }) {
          results {
            id name species type image
            origin { name }
            location { name }
            episode { id name }
          }
        }
      }
    `;

    const variables: any = { page: this.currentPage };
    if (params?.name) variables.name = params.name;

    return this.http.post<any>(this.graphqlUrl, { query, variables }).pipe(
      map(res => {
        const results = res.data.characters.results;
        this.allCharacters.push(...results);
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
  const query = `
    query ($page: Int, $name: String, $species: String, $gender: String, $type: String, $created: String) {
      characters(page: $page, filter: { name: $name, species: $species,gender:$gender,type:$type, created:$created }) {
        info {
          count
          pages
        }
        results {
          id
          name
          species
          gender
          type
          created
          image
          origin { name }
          location { name }
          episode { id name }
        }
      }
    }
  `;

  return this.http.post<any>(this.graphqlUrl, {
    query,
    variables: {
      page: params.page,
      name: params.name || null,
      species: params.species || null,
      gender: params.gender || null,
      type: params.type || null,
        created: params.created || null,
        origin: params.origin || null,
        location: params.location || null,
    }
  }).pipe(
    map(res => res.data.characters)  // 👈 devolvemos EXACTAMENTE info + results
  );
}


loadDetails(character: any): Observable<any> {
  if (!character?.id) return of(null);

  const query = gql`
    query ($id: ID!) {
      character(id: $id) {
        origin {
          name
          dimension
        }
        location {
          name
          dimension
        }
        episode {
          name
          episode
        }
      }
    }
  `;

  return this.apollo
    .query({
      query,
      variables: { id: character.id }
    })
    .pipe(
      map((result: any) => {
        const c = result.data.character;

        return {
          origin: c.origin,
          location: c.location,
          episode: c.episode?.[0] ?? null // solo el primero, igual que tu REST
        };
      })
    );
}

}
