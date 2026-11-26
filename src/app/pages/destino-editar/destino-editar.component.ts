import { Component, NO_ERRORS_SCHEMA, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NativeScriptCommonModule, NativeScriptFormsModule, RouterExtensions } from '@nativescript/angular';

import { EmailValidoDirective } from '../../directives/email-valido.directive';
import { LongitudMinimaDirective } from '../../directives/longitud-minima.directive';
import { DestinosService } from '../../services/destinos.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-destino-editar',
  standalone: true,
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, LongitudMinimaDirective, EmailValidoDirective],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './destino-editar.component.html',
})
export class DestinoEditarComponent {
  private readonly destinosService = inject(DestinosService);
  private readonly toast = inject(ToastService);
  private readonly routerExtensions = inject(RouterExtensions);
  private readonly id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  // Copia de trabajo: el original solo cambia al guardar
  modelo = this.copiar();

  volver(): void {
    this.routerExtensions.back();
  }

  guardar(formularioValido: boolean | null): void {
    if (!formularioValido) {
      this.toast.mostrar('Revisa los campos marcados');
      return;
    }
    this.destinosService.actualizar(this.id, {
      nombre: this.modelo.nombre.trim(),
      descripcion: this.modelo.descripcion.trim(),
      contacto: this.modelo.contacto.trim(),
    });
    this.toast.mostrar('Cambios guardados');
    this.volver();
  }

  private copiar() {
    const destino = this.destinosService.obtener(this.id);
    return destino
      ? { nombre: destino.nombre, descripcion: destino.descripcion, contacto: destino.contacto }
      : { nombre: '', descripcion: '', contacto: '' };
  }
}
