# libreta-actividad-cientifica-fq4 — Física y Química 4.º ESO · 01 La actividad científica: magnitudes

Estilo: **garabato de apuntes de estudiante en libreta** (referencia `docs/animaciones-png/referencia-libreta-garabato.png`; contornos negros ligeramente irregulares y naturales, coloreado mediante rayados imperfectos con lápices o bolígrafos de color, formas simples sin realismo ni 3D, sin textos/cifras/marcos/cuadrículas, fondo 100 % transparente incluyendo espacios vacíos interiores procesado con `--mode=ink`, peso inferior a `150 KB`). Ver detalles en `docs/animaciones-png/README.md`.

Las 3 lecciones del tema (`fq4-01` a `fq4-03`) usan `<Sketch>` a través de `src/components/lesson/notebook/fq4/tema1-sketches.tsx`: reutilizan cinco dibujos ya listos de otros temas y definen dos dibujos propios pendientes (con reserva vectorial completa en SVG mientras no se generen los PNG).

## PNG reutilizados (`listo`)

| Archivo (`public/lesson/notebook/…`) | Estado | Origen | Lecciones | Uso en la hoja |
|---|---|---|---|---|
| `ecuaciones-2eso/pesa.png` | listo | `ecuaciones-2eso` | `L01Vectores`, `L02Error` | Pesa clásica para masa escalar (`m = 5 kg`) y pesa patrón sobre el platillo de la balanza (`50,0 g`). |
| `trabajo-cientifico-fq3/cronometro.png` | listo | `trabajo-cientifico-fq3` | `L01Vectores`, `L02Error` | Cronómetro de mano para tiempo escalar (`t = 12 s`), error aleatorio al cronometrar y medidas repetidas. |
| `trabajo-cientifico-fq3/coche-velocidad.png` | listo | `trabajo-cientifico-fq3` | `L01Vectores` | Coche en movimiento acompañando al vector velocidad (`v = 20 m/s`). |
| `algebra-2eso/balanza-pesas.png` | listo | `algebra-2eso` | `L02Error` | Balanza asociada al ejemplo de instrumento descalibrado (error sistemático). |
| `trabajo-cientifico-fq3/regla-lapiz.png` | listo | `trabajo-cientifico-fq3` | `L02Error`, `L03AjusteLineal` | Regla graduada y lápiz para medir longitudes (49 cm frente a 50 cm) y estiramientos del muelle. |

## Encargos específicos del tema (`pendiente`)

| Archivo (`public/lesson/notebook/actividad-cientifica-fq4/…`) | Estado | Proporción | Entregar a | Se ve a | Lecciones | Contenido | Notas de estilo |
|---|---|---|---|---|---|---|---|
| `brujula-vector.png` | pendiente | 1 : 1 | 256 × 256 | 38–44 px | `L01Vectores` | Brújula redonda de bolsillo con anilla superior, esfera limpia con cuatro marcas en cruz (sin letras N/S/E/O) y aguja bicolor roja y azul apuntando en diagonal. | Contorno negro irregular de apuntes, aro rayado suave en marrón/ocre, mitad norte de la aguja rayada en rojo y mitad sur en azul; interior de la esfera y fondo 100 % transparentes, `< 150 KB`. |
| `muelle-pesa.png` | pendiente | 3 : 4 | 192 × 256 | 36 × 62 px | `L03AjusteLineal` | Soporte horizontal superior rayado del que cuelga un muelle helicoidal vertical con gancho y una pequeña pesa trapezoidal colgando en su extremo inferior. | Trazos negros ligeramente irregulares, soporte superior con rayado de sombreado, espiral limpia sin fondo opaco y pesa rayada en rojo suave; sin números ni reglas ni texto, fondo e interiores transparentes, `< 150 KB`. |
