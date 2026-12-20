# PNG para animaciones de lección

Las animaciones (`src/components/lesson/anim/scenes/`) se dibujan con formas vectoriales. Cuando un objeto gana siendo un dibujo de
verdad (una porción de pizza en vez de un círculo, una caja en vez de un rectángulo), la escena lo pide como **PNG** y sigue
funcionando con la forma vectorial hasta que el archivo exista.

Reparto del trabajo:

1. **Quien programa la escena** (Claude) usa `<Sprite>` y escribe el encargo en `docs/animaciones-png/<escena>.md`.
2. **Quien genera las imágenes** (Codex) lee esos `.md`, genera cada PNG y lo guarda en la ruta indicada. No toca código.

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

### En libretas de Matemáticas (`<Sketch>`)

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

## Para Codex: cómo generar

Lee todos los `.md` de esta carpeta (menos este). Cada uno tiene una tabla con **un PNG por fila** y el estado. Genera solo las
filas con estado `pendiente`, guarda el archivo en la ruta exacta y cambia el estado a `hecho`.

### Estilo común (obligatorio, salvo que el encargo diga otra cosa)

- Dibujo didáctico de **libro de texto de la ESO**: contorno fino marrón oscuro (#3b2a1e, grosor uniforme), colores planos con una
  sola capa de sombreado suave. Sin fotorrealismo, sin 3D, sin degradados dramáticos.
- Se verá sobre una **hoja de libreta amarilla clara (#fdf3ae)**: evita amarillos pálidos y blancos puros en el borde del objeto;
  el contorno oscuro debe cerrar toda la silueta.
- **Fondo transparente real** (PNG con canal alfa). Sin halo, sin brillo exterior, sin sombra proyectada en el suelo.
- **Sin texto, cifras, marcas ni logotipos.**
- El objeto ocupa el lienzo dejando un **margen del 6 %** por cada lado, centrado. Respeta la proporción ancho × alto del encargo.
- Muchos de estos dibujos se ven **muy pequeños** (el encargo dice a cuántos píxeles): pocas piezas, formas grandes, nada de
  detalle fino que desaparezca al reducir.
- Las piezas de una misma escena comparten paleta, grosor de contorno y punto de vista.

### Física y Química

En `fq2`, `fq3`, `fq4`, `fq1b`, `fis2b` y `qui2b` usar ilustración científica digital en teoría, animaciones y retos. Tomar como referencia las escenas de [2.º ESO](../../src/components/lesson/notebook/fq2/) y los colores de [kit.tsx](../../src/components/lesson/notebook/kit.tsx). Usar contornos regulares, formas claras, rellenos lisos y transparencias para mostrar el interior. Mantener el mismo objeto, proporciones y código de color al pasar de la explicación al reto.

Preferir SVG para esquemas, aparatos y piezas variables. Si un objeto requiere PNG, conservar el mismo acabado y fondo transparente. Integrar con `Sketch` y reserva vectorial. Evitar textura de papel, rayado, trazo de lápiz y el procesado de tinta. Esta pauta prevalece sobre encargos antiguos de la asignatura que mencionen garabatos. Revisar la imagen real antes de reutilizarla.

### Estilo cuaderno de Matemáticas

A diferencia de las escenas de diapositivas sobre hoja amarilla (`#fdf3ae`), las libretas de Matemáticas simulan el cuaderno de clase del alumno sobre hoja blanca (`#ffffff`):

- **Referencia visual oficial:** [`docs/animaciones-png/referencia-libreta-garabato.png`](referencia-libreta-garabato.png).
- **Estilo:** garabato dibujado a mano por un estudiante mientras toma apuntes:
  - Trazos de bolígrafo ligeramente irregulares y naturales.
  - Contornos negros, sencillos y reconocibles.
  - Coloreado mediante rayados imperfectos, como si se hubiera realizado con lápices de colores o bolígrafos.
  - Estética desenfadada, minimalista y juvenil, sin resultar excesivamente infantil; formas simples, sin detalles innecesarios.
  - Sin realismo, efectos 3D, degradados ni sombras digitales.
  - Objeto completamente aislado y centrado, sin textos, títulos, números, fórmulas, explicaciones, marcos, hojas de papel ni cuadrículas.
  - **Fondo completamente transparente, incluyendo los espacios vacíos del interior del dibujo cuando corresponda** (debe parecer un dibujo realizado directamente sobre la libreta, no una pegatina ni una ilustración de libro comercial).
- **Prompt base para generar el bruto sobre `#FFFFFF` antes de quitar el fondo:**
  ```text
  Genera una ilustración de [OBJETO] para utilizar como recurso gráfico en una plataforma educativa de matemáticas cuya interfaz simula una libreta de clase de un alumno. La ilustración debe parecer un garabato dibujado a mano por un estudiante mientras toma apuntes: trazos de bolígrafo ligeramente irregulares y naturales, contornos negros sencillos y reconocibles, coloreado mediante rayados imperfectos como si se hubiera realizado con lápices de colores o bolígrafos, estética desenfadada, minimalista y juvenil sin resultar excesivamente infantil, formas simples sin detalles innecesarios, sin realismo, efectos 3D, degradados ni sombras digitales. Objeto completamente aislado y centrado sobre fondo blanco puro uniforme (#FFFFFF). No incluyas textos, títulos, números, fórmulas, explicaciones, marcos, hojas de papel ni cuadrículas.
  ```
- **Procesado obligatorio con `scripts/notebook-sketch-png.mjs --mode=ink`:** convierte la luminancia blanca en canal alfa con desmezclado para eliminar el fondo exterior y dejar también transparentes los espacios vacíos del interior del dibujo, recortando al margen del 6 % y exportando a las medidas de `Entregar a`. (El modo `--mode=floodfill` queda reservado solo si algún dibujo puntual requiriera conservar blancos opacos interiores.)

### Tamaños

Cada encargo da dos medidas:

- **Generar a**: el lienzo en el que se dibuja (grande, para que el contorno salga limpio).
- **Entregar a**: el tamaño final del PNG guardado (reducido desde el anterior). Peso máximo: 150 KB por archivo.

### Comprobación antes de dar una fila por hecha

- El archivo abre con canal alfa y las esquinas son transparentes.
- Mide exactamente lo indicado en «Entregar a».
- Reducido al tamaño «Se ve a», se sigue reconociendo qué es.

## Plantilla de encargo (`docs/animaciones-png/<escena>.md`)

```md
# <escena> — <lección y diapositiva donde sale>

Qué cuenta la animación en una frase, y qué papel hace cada dibujo.

| Archivo (`public/lesson/anim/<escena>/…`) | Estado | Proporción | Generar a | Entregar a | Se ve a | Contenido | Notas de estilo |
|---|---|---|---|---|---|---|---|
```

- **Se ve a**: tamaño aproximado en pantalla, en píxeles.
- **Contenido**: qué hay en el dibujo, punto de vista, cuántos elementos, qué NO debe aparecer.
- **Notas de estilo**: colores concretos y lo que debe casar con las otras piezas de la escena.
