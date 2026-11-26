# SGV Asistencia — app instalable

Página que permite instalar el control de asistencia de Soluciones Globales de Vivienda S.A. en el celular, con ícono propio y en pantalla completa, sin barras del navegador.

No contiene datos del personal. Solo muestra, dentro de un marco, la app que corre en Google Apps Script. Los datos viven en Google.

## Cómo instalarla

**Android (Chrome)**
1. Abre el enlace de la app en Chrome.
2. Toca **Instalar** en el aviso de arriba, o el menú ⋮ y luego **Instalar app**.

**iPhone (Safari)**
1. Abre el enlace en **Safari**. Desde Chrome en iPhone no se puede instalar.
2. Toca **Compartir** (el cuadro con la flecha) y luego **Agregar a inicio**.

La primera vez que marques, el celular pedirá permiso para usar la ubicación. Hay que aceptarlo.

## Mantenimiento

- Si se publica una implementación nueva de Apps Script con otra URL, se cambia `URL_APP` en `index.html`.
- La app de Apps Script solo acepta abrirse dentro de esta página (constante `ORIGENES_APP` en `Index.html` y `Quiosco.html`). Si esta página cambia de dirección, también hay que actualizar esa constante.
- Para que los celulares reciban una versión nueva de esta página, se sube el número de `VERSION` en `sw.js`.
- El quiosco de tablet se abre con `?p=quiosco` al final del enlace.
