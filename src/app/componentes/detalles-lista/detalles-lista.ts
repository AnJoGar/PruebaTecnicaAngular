import { Component, Inject, Input, OnChanges } from '@angular/core';
import { Rickmorty } from '../../servicios/rickmorty';
import { Observable, switchMap, of, forkJoin } from 'rxjs';
import { CommonModule } from '@angular/common';
import { IRickMortyAPI } from '../../interfaces/IRickMortyAPI';
import { RickMortyAPI } from '../../servicios/rickmorty.token';
@Component({
  selector: 'app-detalles-lista',
  templateUrl: './detalles-lista.html',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './detalles-lista.css',
})
export class DetallesLista implements OnChanges {
  @Input() character: any = null;
  details$!: Observable<any>;


  constructor(private service1: Rickmorty,@Inject(RickMortyAPI) private service: IRickMortyAPI,) { }

  ngOnChanges() {
    if (!this.character) return;

    this.details$ = this.service.loadDetails(this.character).pipe(
      switchMap(details => {
        // residentes
        const originResUrl = details.origin?.residents?.[0] ?? null;
        const locationResUrl = details.location?.residents?.[0] ?? null;

        // episodio
        const episodeUrl = details.episode?.[0] ?? null;

        return forkJoin({
          details: of(details),
          originResident: originResUrl ? this.service1.getByUrl(originResUrl) : of(null),
          locationResident: locationResUrl ? this.service1.getByUrl(locationResUrl) : of(null),
          episode: episodeUrl ? this.service1.getByUrl(episodeUrl) : of(null)
        });
      })
    );
  }
}
