import { Component, NO_ERRORS_SCHEMA, OnDestroy, OnInit, inject } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule, RouterExtensions } from '@nativescript/angular';
import { Dialogs, EventData, ItemEventData, View } from '@nativescript/core';
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';
import { Subscription } from 'rxjs';

import { CATEGORIAS, Destino } from '../../models/destino.model';
import { DestinosService } from '../../services/destinos.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-destinos-lista',
  standalone: true,
  imports: [NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './destinos-lista.component.html',
})
export class DestinosListaComponent implements OnInit, OnDestroy {
  termino = '';
  resultados: Destino[] = [];

  private readonly destinosService = inject(DestinosService);
  private readonly toast = inject(ToastService);
  private readonly routerExtensions = inject(RouterExtensions);
  private suscripcion?: Subscription;
  private recarga?: Subscription;

  ngOnInit(): void {
    this.buscar();
    this.suscripcion = this.destinosService.cambios$.subscribe(() => this.buscar());
  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
    this.recarga?.unsubscribe();
  }

  buscar(): void {
    // filter() devuelve un arreglo nuevo, por lo que el ListView se redibuja
    this.resultados = this.destinosService.buscar(this.termino);
  }

  limpiar(): void {
    this.termino = '';
    this.buscar();
  }

  verDetalle(args: ItemEventData): void {
    const destino = this.resultados[args.index];
    this.routerExtensions.navigate(['/destinos', destino.id], {
      transition: { name: 'slide' },
    });
  }

  actualizarLista(args: EventData): void {
    const pullToRefresh = args.object as PullToRefresh;
    this.recarga = this.destinosService.traerNuevo().subscribe((nuevo) => {
      pullToRefresh.refreshing = false;
      this.toast.mostrar(`Nuevo destino: ${nuevo.nombre}`);
    });
  }

  elegirCategoria(destino: Destino): void {
    Dialogs.action({
      title: 'Cambiar categoría',
      message: destino.nombre,
      cancelButtonText: 'Cancelar',
      actions: CATEGORIAS,
    }).then((opcion) => {
      if (CATEGORIAS.includes(opcion)) {
        this.destinosService.cambiarCategoria(destino.id, opcion);
        this.toast.mostrar(`Categoría cambiada a ${opcion}`);
      }
    });
  }

  marcarFavorito(args: EventData, destino: Destino): void {
    const icono = args.object as View;
    icono
      .animate({ rotate: 360, scale: { x: 1.5, y: 1.5 }, duration: 350 })
      .then(() => icono.animate({ scale: { x: 1, y: 1 }, duration: 150 }))
      .then(() => {
        icono.rotate = 0;
        const esFavorito = this.destinosService.alternarFavorito(destino.id);
        this.toast.mostrar(esFavorito ? 'Agregado a favoritos' : 'Quitado de favoritos');
      })
      .catch((error) => console.error(error));
  }
}
