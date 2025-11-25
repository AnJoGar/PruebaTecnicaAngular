import { Component, Input, OnChanges } from '@angular/core';
import { Rickmorty } from '../../servicios/rickmorty';
import { Observable, switchMap, of, forkJoin } from 'rxjs';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-detalles-lista',
  templateUrl: './detalles-lista.html',
   standalone: true,                              
  imports: [ CommonModule ],  
  styleUrl: './detalles-lista.css',
})
export class DetallesLista implements OnChanges {
  @Input() character: any = null;
  details$!: Observable<any>;
   

  constructor(private service: Rickmorty) {}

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
          originResident: originResUrl ? this.service.getByUrl(originResUrl) : of(null),
          locationResident: locationResUrl ? this.service.getByUrl(locationResUrl) : of(null),
          episode: episodeUrl ? this.service.getByUrl(episodeUrl) : of(null)
        });
      })
    );
  }
}
