import { Routes } from '@angular/router';
import { RouterModule } from '@angular/router';
import { Lista } from './componentes/lista/lista';
import { DetallesLista } from './componentes/detalles-lista/detalles-lista';

import { Home } from './componentes/home/home';
import { Total } from './componentes/total/total';

export const routes: Routes = [
  { path: 'lista', component: Lista },
{ path: 'detalle', component: DetallesLista },
{ path: 'home', component: Home },

{ path: 'total', component: Total },
  { path: '', redirectTo: 'lista', pathMatch: 'full' }
];