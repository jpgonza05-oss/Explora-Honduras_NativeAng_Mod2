import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptRouterModule } from '@nativescript/angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NativeScriptRouterModule],
  schemas: [NO_ERRORS_SCHEMA],
  template: '<page-router-outlet></page-router-outlet>',
})
export class AppComponent {}
