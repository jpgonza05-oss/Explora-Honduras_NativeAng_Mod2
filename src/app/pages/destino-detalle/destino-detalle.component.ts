import { Component, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NativeScriptCommonModule, RouterExtensions } from '@nativescript/angular';
import { Color, EventData, View } from '@nativescript/core';

import { Destino } from '../../models/destino.model';
import { DestinosService } from '../../services/destinos.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-destino-detalle',
  standalone: true,
  imports: [NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './destino-detalle.component.html',
})
export class DestinoDetalleComponent {
  private readonly destinosService = inject(DestinosService);
  private readonly toast = inject(ToastService);
  private readonly routerExtensions = inject(RouterExtensions);
  private readonly route = inject(ActivatedRoute);

  readonly destino: Destino | undefined = this.destinosService.obtener(
    Number(this.route.snapshot.paramMap.get('id'))
  );

  volver(): void {
    this.routerExtensions.back();
  }

  editar(): void {
    this.routerExtensions.navigate(['/destinos', this.destino!.id, 'editar'], {
      transition: { name: 'slide' },
    });
  }

  /** Gesto double tap sobre la imagen. */
  alDobleToque(): void {
    const esFavorito = this.destinosService.alternarFavorito(this.destino!.id);
    this.toast.mostrar(esFavorito ? 'Agregado a favoritos' : 'Quitado de favoritos');
  }

  /** Gesto long press sobre el botón: animación de color y giro. */
  async alMantenerPresionado(args: { object: unknown }): Promise<void> {
    const boton = args.object as View;
    await boton.animate({ backgroundColor: new Color('#F4A261'), rotate: 360, duration: 600 });
    await boton.animate({ backgroundColor: new Color('#0B6E69'), duration: 400 });
    boton.rotate = 0;
    this.toast.mostrar(`${this.destino!.nombre}: ${this.destino!.ubicacion}, Honduras`);
  }

  alTocar(_args: EventData): void {
    this.toast.mostrar('Mantén presionado el botón para ver la ubicación');
  }
}
