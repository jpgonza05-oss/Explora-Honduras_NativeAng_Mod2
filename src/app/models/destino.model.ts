export const CATEGORIAS = ['Playa', 'Montaña', 'Cultura', 'Aventura'];

export interface Destino {
  id: number;
  nombre: string;
  ubicacion: string;
  descripcion: string;
  categoria: string;
  imagen: string;
  contacto: string;
  favorito: boolean;
}
