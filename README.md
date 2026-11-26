# Explora Honduras

Aplicación móvil hecha con **NativeScript 8.9 + Angular 19**: un catálogo de destinos turísticos con búsqueda, detalle y edición.

## Requisitos
- Node.js 22.12 o superior
- NativeScript CLI: `npm install -g nativescript`
- Android Studio (SDK y un emulador o teléfono) y JDK
- Verificar el entorno con `ns doctor android`

## Ejecución
```bash
npm install
ns run android
```

## Dónde se cumple cada consigna

| # | Consigna | Implementación | Cómo probarla |
|---|----------|----------------|---------------|
| 1 | Búsqueda con ListView y FlexboxLayout anidado | `pages/destinos-lista/destinos-lista.component.html` | Escribe en el buscador |
| 2 | Navegación listado → detalle con `RouterExtensions.navigate` | `verDetalle()` en `destinos-lista.component.ts` | Toca un destino |
| 3 | Pull to refresh | `actualizarLista()` y `traerNuevo()` en `destinos.service.ts` | Desliza la lista hacia abajo |
| 4 | Diálogo *action* que modifica el objeto | `elegirCategoria()` | Toca la etiqueta de categoría (cambia `categoria` e `imagen`) |
| 5 | Toast | `services/toast.service.ts` (API nativa de Android) | Actualiza, guarda o marca un favorito |
| 6 | Two way binding `[(ngModel)]` | Buscador y formulario de edición | La vista previa cambia al escribir |
| 7 | Validadores personalizados con directivas | `directives/longitud-minima.directive.ts` y `email-valido.directive.ts` | Detalle → Editar destino |
| 8 | Detección de gestos | `doubleTap` y `longPress` en el detalle | Doble toque en la imagen; mantén presionado el botón 📍 |
| 9 | Animaciones | `marcarFavorito()` (giro y escala) y `alMantenerPresionado()` (color y giro) | Toca ☆ o mantén presionado 📍 |
| 10 | Splash screen personalizado para Android | `App_Resources/Android/src/main/res` (`drawable-nodpi/splash_screen.xml`, `values/styles.xml`, `values-v31/styles.xml`) | Cierra por completo la app y vuelve a abrirla |

## Estructura
```
src/app
├── models/       modelo Destino y categorías
├── services/     datos y avisos toast
├── directives/   validadores personalizados
└── pages/        listado, detalle y edición
```

## Notas
- Los datos se guardan en memoria: al cerrar la app vuelven a su estado inicial.
- El "servicio remoto" del pull to refresh es simulado con RxJS (`delay`).
- Las ilustraciones y el logo son gráficos simples creados para este proyecto.
