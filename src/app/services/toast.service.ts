import { Injectable } from '@angular/core';
import { Dialogs, Utils, isAndroid } from '@nativescript/core';

/** Muestra avisos breves usando el Toast nativo de Android. */
@Injectable({ providedIn: 'root' })
export class ToastService {
  mostrar(mensaje: string): void {
    if (isAndroid) {
      android.widget.Toast.makeText(
        Utils.android.getApplicationContext(),
        mensaje,
        android.widget.Toast.LENGTH_SHORT
      ).show();
    } else {
      // iOS no tiene Toast nativo: se usa un diálogo como alternativa
      Dialogs.alert({ message: mensaje, okButtonText: 'OK' });
    }
  }
}
