# PNG heredados de animaciones y libretas

Las ilustraciones nuevas se dibujan en SVG técnico, sin estilo sketch. Si se retoma un encargo pendiente de esta carpeta, usar el documento para recuperar el objeto, su función y su tamaño en la escena. Aplicar la [guía de ilustraciones nuevas](../lesson-illustrations.md#ilustraciones-nuevas).

Las secciones siguientes documentan la integración y el mantenimiento de los PNG existentes.

## En el código

```tsx
import { Sprite } from "@/components/lesson/anim/sprite";

<Sprite
  src="/lesson/anim/divisibilidad-grupos/porcion-pizza.png"
  x={120} y={210}          // centro, en unidades del lienzo (800 de ancho)
  w={26}                   // tamaño en unidades del lienzo; `h` opcional
  fallback={<circle cx={120} cy={210} r={9} fill={MANIM.blue} />}
/>
```

- En los **diagramas de teoría** (`src/components/lesson/anim/diagramas/`) se usa el elemento `img(src, centro, ancho, alto, reserva)`
  del motor, que hace lo mismo que `<Sprite>`: `reserva` son los elementos vectoriales que se ven mientras falta el PNG.
- `fallback` es obligatorio: es lo que se ve mientras falta el PNG (y en los tests).
- El movimiento lo pone el grupo que envuelve al `Sprite` (`<g className="anim-t" style={{ transform }}>`), igual que con las formas.
- El PNG **no lleva números, letras ni signos**: todo lo que cambia con los parámetros (cantidades, rótulos, colores de grupo) lo
  sigue dibujando la escena encima.
- Archivos en `public/lesson/anim/<escena>/<nombre>.png`, en minúsculas y con guiones.

### Componente heredado de libreta (`<Sketch>`)

```tsx
import { Sketch } from "@/components/lesson/notebook/primitives";

<Sketch
  src="/lesson/notebook/proporcionalidad-2eso/balon.png"
  x={90} y={110}
  w={36}
  fallback={<circle cx={90} cy={110} r={14} fill="#ecebfc" stroke="#121a3d" strokeWidth={1.8} />}
/>
```

- `Sketch` lleva siempre `pointerEvents="none"` para no tapar asas `DraggablePoint` y acepta `opacity` y `rotate`.
- `fallback` es obligatorio: es la reserva vectorial que se dibuja mientras no exista el PNG.
- Archivos en `public/lesson/notebook/<tema>/<nombre>.png` y encargos en `docs/animaciones-png/libreta-<tema>.md`.

## Inventario heredado

Los demás archivos Markdown de la carpeta registran rutas, escenas y estados de los encargos anteriores. El estado `pendiente` indica que el archivo no estaba entregado en ese momento.

### Física y Química

Usar [SVG técnico con líneas regulares y colores planos](../lesson-illustrations.md#física-y-química) para todas las ilustraciones nuevas en `fq2`, `fq3`, `fq4`, `fq1b`, `fis2b` y `qui2b`. Antes de reutilizar un recurso antiguo, comprobar que su aspecto encaje con el resto de la escena.

### Tamaños

Cada encargo da dos medidas:

- **Generar a**: el lienzo en el que se dibuja (grande, para que el contorno salga limpio).
- **Entregar a**: el tamaño final del PNG guardado (reducido desde el anterior). Peso máximo: 150 KB por archivo.

### Comprobación antes de dar una fila por hecha

- El archivo abre con canal alfa y las esquinas son transparentes.
- Mide exactamente lo indicado en «Entregar a».
- Reducido al tamaño «Se ve a», se sigue reconociendo qué es.

## Formato de los encargos del inventario

```md
# <escena> — <lección y diapositiva donde sale>

Qué cuenta la animación en una frase, y qué papel hace cada dibujo.

| Archivo (`public/lesson/anim/<escena>/…`) | Estado | Proporción | Generar a | Entregar a | Se ve a | Contenido | Notas de estilo |
|---|---|---|---|---|---|---|---|
```

- **Se ve a**: tamaño aproximado en pantalla, en píxeles.
- **Contenido**: qué hay en el dibujo, punto de vista, cuántos elementos, qué NO debe aparecer.
- **Notas de estilo**: colores concretos y lo que debe casar con las otras piezas de la escena.
