import { Directive, Input, OnChanges, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

/**
 * Validador personalizado: exige una cantidad mínima de caracteres,
 * sin contar los espacios del inicio y del final.
 * Uso: <TextField [(ngModel)]="valor" appLongitudMinima="4">
 */
@Directive({
  selector: '[appLongitudMinima]',
  standalone: true,
  providers: [
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => LongitudMinimaDirective), multi: true },
  ],
})
export class LongitudMinimaDirective implements Validator, OnChanges {
  @Input('appLongitudMinima') minimo: number | string = 1;

  private alCambiar: () => void = () => {};

  validate(control: AbstractControl): ValidationErrors | null {
    const actual = String(control.value ?? '').trim().length;
    const requerido = Number(this.minimo);
    return actual >= requerido ? null : { longitudMinima: { requerido, actual } };
  }

  registerOnValidatorChange(fn: () => void): void {
    this.alCambiar = fn;
  }

  ngOnChanges(): void {
    this.alCambiar();
  }
}
