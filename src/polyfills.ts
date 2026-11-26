// Polyfills de NativeScript
import '@nativescript/core/globals';
import '@nativescript/angular/polyfills';

// Zone.js (detección de cambios de Angular) y sus parches para NativeScript
import '@nativescript/zone-js/dist/pre-zone-polyfills';
import 'zone.js';
import '@nativescript/zone-js';
