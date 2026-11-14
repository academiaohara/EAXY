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

- `fallback` es obligatorio: es lo que se ve mientras falta el PNG (y en los tests).
- El movimiento lo pone el grupo que envuelve al `Sprite` (`<g className="anim-t" style={{ transform }}>`), igual que con las formas.
- El PNG **no lleva números, letras ni signos**: todo lo que cambia con los parámetros (cantidades, rótulos, colores de grupo) lo
  sigue dibujando la escena encima.
- Archivos en `public/lesson/anim/<escena>/<nombre>.png`, en minúsculas y con guiones.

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
