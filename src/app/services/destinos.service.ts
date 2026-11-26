import { Injectable } from '@angular/core';
import { Observable, Subject, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

import { Destino } from '../models/destino.model';

type DatosDestino = Omit<Destino, 'id' | 'favorito' | 'imagen' | 'contacto'>;

const imagenDe = (categoria: string): string => {
  const archivos: Record<string, string> = {
    Playa: 'playa',
    'Montaña': 'montana',
    Cultura: 'cultura',
    Aventura: 'aventura',
  };
  return `~/assets/images/${archivos[categoria]}.png`;
};

const INICIALES: DatosDestino[] = [
  { nombre: 'Ruinas de Copán', ubicacion: 'Copán', categoria: 'Cultura', descripcion: 'Sitio arqueológico maya famoso por sus estelas y su escalinata jeroglífica.' },
  { nombre: 'West Bay', ubicacion: 'Roatán', categoria: 'Playa', descripcion: 'Playa de arena clara y arrecife cercano, ideal para hacer snorkel.' },
  { nombre: 'Parque La Tigra', ubicacion: 'Francisco Morazán', categoria: 'Montaña', descripcion: 'Bosque nublado con senderos a poca distancia de Tegucigalpa.' },
  { nombre: 'Río Cangrejal', ubicacion: 'Atlántida', categoria: 'Aventura', descripcion: 'Río conocido por el rafting y sus paisajes junto a Pico Bonito.' },
  { nombre: 'Fortaleza de Omoa', ubicacion: 'Cortés', categoria: 'Cultura', descripcion: 'Fortificación de la época colonial construida frente al Caribe.' },
];

// Reserva de elementos que llegan al usar "pull to refresh"
const NUEVOS: DatosDestino[] = [
  { nombre: 'Lago de Yojoa', ubicacion: 'Región central', categoria: 'Aventura', descripcion: 'Lago rodeado de montañas, apreciado para observar aves y pasear en lancha.' },
  { nombre: 'Cerro Las Minas', ubicacion: 'Lempira', categoria: 'Montaña', descripcion: 'El punto más alto de Honduras, dentro del Parque Nacional Celaque.' },
  { nombre: 'Punta Sal', ubicacion: 'Tela', categoria: 'Playa', descripcion: 'Playas y bosque tropical dentro del Parque Nacional Jeannette Kawas.' },
  { nombre: 'Centro de Comayagua', ubicacion: 'Comayagua', categoria: 'Cultura', descripcion: 'Casco histórico con catedral, plazas y arquitectura colonial.' },
  { nombre: 'Cataratas de Pulhapanzak', ubicacion: 'Cortés', categoria: 'Aventura', descripcion: 'Gran caída de agua con senderos y recorridos de canopy.' },
  { nombre: 'Cayos Cochinos', ubicacion: 'Caribe hondureño', categoria: 'Playa', descripcion: 'Pequeñas islas y cayos con arrecifes protegidos.' },
];

/** Fuente de datos única de la aplicación (en memoria). */
@Injectable({ providedIn: 'root' })
export class DestinosService {
  private siguienteId = 1;
  private destinos: Destino[] = INICIALES.map((d) => this.crear(d));
  private cambios = new Subject<void>();

  /** Avisa a los listados cuando cambia algún destino. */
  readonly cambios$ = this.cambios.asObservable();

  buscar(termino: string): Destino[] {
    const texto = this.normalizar(termino);
    return this.destinos.filter((d) =>
      this.normalizar(`${d.nombre} ${d.ubicacion} ${d.categoria}`).includes(texto)
    );
  }

  obtener(id: number): Destino | undefined {
    return this.destinos.find((d) => d.id === id);
  }

  actualizar(id: number, datos: Partial<Destino>): void {
    const destino = this.obtener(id);
    if (!destino) {
      return;
    }
    Object.assign(destino, datos);
    this.cambios.next();
  }

  cambiarCategoria(id: number, categoria: string): void {
    this.actualizar(id, { categoria, imagen: imagenDe(categoria) });
  }

  alternarFavorito(id: number): boolean {
    const destino = this.obtener(id);
    if (!destino) {
      return false;
    }
    this.actualizar(id, { favorito: !destino.favorito });
    return destino.favorito;
  }

  /** Simula la respuesta de un servicio remoto con un destino aleatorio. */
  traerNuevo(): Observable<Destino> {
    return of(null).pipe(
      delay(1500),
      map(() => {
        const base = NUEVOS[Math.floor(Math.random() * NUEVOS.length)];
        const repetidos = this.destinos.filter((d) => d.nombre.startsWith(base.nombre)).length;
        const nombre = repetidos ? `${base.nombre} (${repetidos + 1})` : base.nombre;
        const nuevo = this.crear({ ...base, nombre });
        this.destinos.unshift(nuevo);
        this.cambios.next();
        return nuevo;
      })
    );
  }

  private crear(datos: DatosDestino): Destino {
    return {
      ...datos,
      id: this.siguienteId++,
      imagen: imagenDe(datos.categoria),
      contacto: 'info@ejemplo.com',
      favorito: false,
    };
  }

  /** Búsqueda sin distinguir mayúsculas ni tildes. */
  private normalizar(texto: string): string {
    return (texto || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  }
}
