import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

/** Validador personalizado: comprueba el formato básico de un correo. */
@Directive({
  selector: '[appEmailValido]',
  standalone: true,
  providers: [
    { provide: NG_VALIDATORS, useExisting: forwardRef(() => EmailValidoDirective), multi: true },
  ],
})
export class EmailValidoDirective implements Validator {
  private readonly patron = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  validate(control: AbstractControl): ValidationErrors | null {
    return this.patron.test(String(control.value ?? '').trim()) ? null : { emailValido: true };
  }
}
