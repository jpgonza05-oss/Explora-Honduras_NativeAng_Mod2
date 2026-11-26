import { Routes } from '@angular/router';

import { DestinoDetalleComponent } from './pages/destino-detalle/destino-detalle.component';
import { DestinoEditarComponent } from './pages/destino-editar/destino-editar.component';
import { DestinosListaComponent } from './pages/destinos-lista/destinos-lista.component';

export const routes: Routes = [
  { path: '', redirectTo: '/destinos', pathMatch: 'full' },
  { path: 'destinos', component: DestinosListaComponent },
  { path: 'destinos/:id', component: DestinoDetalleComponent },
  { path: 'destinos/:id/editar', component: DestinoEditarComponent },
];
