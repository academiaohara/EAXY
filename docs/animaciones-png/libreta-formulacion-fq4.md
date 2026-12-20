# libreta-formulacion-fq4 — Física y Química 4.º ESO · 04 Formulación y nomenclatura inorgánica

Estilo: **garabato de apuntes de estudiante en libreta** (referencia `docs/animaciones-png/referencia-libreta-garabato.png`; contornos negros ligeramente irregulares y naturales, coloreado mediante rayados imperfectos con lápices o bolígrafos de color, formas simples sin realismo ni 3D, sin textos/cifras/marcos/cuadrículas, fondo 100 % transparente incluyendo espacios vacíos interiores procesado con `--mode=ink`, peso inferior a `150 KB`). Ver detalles en `docs/animaciones-png/README.md`.

Las 6 lecciones del tema (`fq4-11` a `fq4-16`) usan `<Sketch>` a través de `src/components/lesson/notebook/fq4/tema4-sketches.tsx`: reutilizan tres dibujos ya listos de otros temas y definen tres dibujos propios pendientes (con reserva vectorial completa en SVG mientras no se generen los PNG).

## PNG reutilizados (`listo`)

| Archivo (`public/lesson/notebook/…`) | Estado | Origen | Lecciones | Uso en la hoja |
|---|---|---|---|---|
| `atomo-fq3/sal-cristal.png` | listo | `atomo-fq3` | `L11Oxidacion`, `L14SalesBinarias` | Cristales de sal común (`NaCl`) acompañando números de oxidación y sales binarias. |
| `algebra-2eso/balanza-pesas.png` | listo | `algebra-2eso` | `L11Oxidacion`, `L14SalesBinarias` | Balanza de equilibrio representando suma nula de cargas / neutralidad eléctrica. |
| `trabajo-cientifico-fq3/atomo.png` | listo | `trabajo-cientifico-fq3` | `L11Oxidacion`, `L12Oxidos` | Esquema atómico acompañando la cesión o intercambio de números de oxidación. |

## Encargos específicos del tema (`pendiente`)

| Archivo (`public/lesson/notebook/formulacion-fq4/…`) | Estado | Proporción | Entregar a | Se ve a | Lecciones | Contenido | Notas de estilo |
|---|---|---|---|---|---|---|---|
| `clavo-oxidado.png` | pendiente | 1 : 1 | 256 × 256 | 38–44 px | `L12Oxidos` | Clavo de hierro en diagonal con pequeñas zonas de herrumbre/óxido rojizo, sin textos ni flechas. | Contorno negro irregular de apuntes, clavo rayado en gris y manchas de óxido rayadas en naranja/rojo; fondo transparente, `< 150 KB`. |
| `matraz-acido.png` | pendiente | 4 : 5 | 205 × 256 | 34 × 40 px | `L13Hidruros`, `L15Hidroxidos` | Matraz Erlenmeyer con disolución líquida en el fondo y una pequeña tira de papel indicador asomando por el cuello, sin cifras ni pH escrito. | Trazo negro natural, líquido rayado en tono rojo/azul suave y tira indicadora amarilla; interior vacío superior y fondo transparentes, `< 150 KB`. |
| `concha-caliza.png` | pendiente | 1 : 1 | 256 × 256 | 36–40 px | `L16Oxisales` | Concha marina sencilla en abanico (carbonato de calcio) con radios simples, sin texto ni cifras. | Contorno negro irregular, rayado suave en ocre/arena pálido y fondo 100 % transparente, `< 150 KB`. |
