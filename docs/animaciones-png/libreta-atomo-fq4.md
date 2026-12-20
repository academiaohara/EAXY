# libreta-atomo-fq4 — Física y Química 4.º ESO · 02 El átomo y la tabla periódica

Estilo: **garabato de apuntes de estudiante en libreta** (referencia `docs/animaciones-png/referencia-libreta-garabato.png`; contornos negros ligeramente irregulares y naturales, coloreado mediante rayados imperfectos con lápices o bolígrafos de color, formas simples sin realismo ni 3D, sin textos/cifras/marcos/cuadrículas, fondo 100 % transparente incluyendo espacios vacíos interiores procesado con `--mode=ink`, peso inferior a `150 KB`). Ver detalles en `docs/animaciones-png/README.md`.

Las 3 lecciones del tema (`fq4-04` a `fq4-06`) usan `<Sketch>` a través de `src/components/lesson/notebook/fq4/tema2-sketches.tsx`: reutilizan tres dibujos ya listos de otros temas y definen dos dibujos propios pendientes (con reserva vectorial completa en SVG mientras no se generen los PNG).

## PNG reutilizados (`listo`)

| Archivo (`public/lesson/notebook/…`) | Estado | Origen | Lecciones | Uso en la hoja |
|---|---|---|---|---|
| `trabajo-cientifico-fq3/atomo.png` | listo | `trabajo-cientifico-fq3` | `L04Configuracion`, `L05TablaBloques`, `L06Propiedades` | Esquema atómico acompañando configuraciones electrónicas, estructura de tabla y capas atómicas. |
| `atomo-fq3/globo-helio.png` | listo | `atomo-fq3` | `L05TablaBloques`, `L06Propiedades` | Globo de helio representando al grupo 18 (gases nobles) y máxima energía de ionización. |
| `atomo-fq3/sal-cristal.png` | listo | `atomo-fq3` | `L05TablaBloques`, `L06Propiedades` | Cristales cúbicos de sal común ilustrando elementos del grupo 1 y grupo 17 / periodo 3 (`Na` y `Cl`). |

## Encargos específicos del tema (`pendiente`)

| Archivo (`public/lesson/notebook/atomo-fq4/…`) | Estado | Proporción | Entregar a | Se ve a | Lecciones | Contenido | Notas de estilo |
|---|---|---|---|---|---|---|---|
| `orbital-lobulos.png` | pendiente | 5 : 4 | 256 × 205 | 48 × 40 px | `L04Configuracion` | A la izquierda una pequeña nube esférica (orbital `s`) y a la derecha dos lóbulos simétricos en forma de ocho vertical (orbital `p`), sin ejes ni letras ni cifras. | Contorno negro irregular de apuntes, esfera rayada suavemente en azul y lóbulos rayados en rojo arriba y amarillo/naranja abajo; fondo 100 % transparente, `< 150 KB`. |
| `iman-hierro.png` | pendiente | 1 : 1 | 256 × 256 | 34–50 px | `L04Configuracion`, `L05TablaBloques` | Imán clásico en forma de herradura/U con puntas grises y dos o tres virutas metálicas cerca de los extremos, sin letras N/S ni textos. | Trazos negros ligeramente irregulares, cuerpo rayado en rojo y azul suave en los polos, pequeñas motas metálicas grises; fondo e interior de la herradura transparentes, `< 150 KB`. |
