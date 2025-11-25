import { Component } from '@angular/core';
import { Lista } from '../lista/lista';
import { DetallesLista } from '../detalles-lista/detalles-lista'; 
import { CommonModule } from '@angular/common';
import { FavoritesService, Character} from '../../servicios/favoritos';
import { Total } from '../total/total';
import { FavoritesNgrxService } from '../../servicios/favoritos-ngrx.service';
@Component({
  selector: 'app-home',

  imports: [  
    CommonModule,
    Lista,
    DetallesLista,
    Total],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

    favorito: Character[] = [];
  seleccionado: Character | null = null;
selectedCharacter: Character | null = null;
selectedFavorites: Character[] = [];
allCharacters: Character[] = [];
  constructor(private favNgrxService: FavoritesNgrxService) {}



onCharactersLoaded(list: Character[]) {
  this.allCharacters = list;
}

ngOnInit() {
  this.favNgrxService.favorites$.subscribe(f => {
    this.favorito = f;
  });
}
  seleccionar(c: Character) {
    this.seleccionado = c;
  }
selectedCharacter1: any = null;

mostrarFavorito() {
  this.selectedFavorites = this.favorito; 
}

  onCharacterSelected(c: Character) {
    this.selectedCharacter = c;                 
  }

  showFavorite(fav: Character) {
    this.selectedCharacter = fav;              
  }
}
