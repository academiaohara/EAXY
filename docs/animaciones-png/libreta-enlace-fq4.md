# libreta-enlace-fq4 — Física y Química 4.º ESO · 03 Enlace químico

Estilo: **garabato de apuntes de estudiante en libreta** (referencia `docs/animaciones-png/referencia-libreta-garabato.png`; contornos negros ligeramente irregulares y naturales, coloreado mediante rayados imperfectos con lápices o bolígrafos de color, formas simples sin realismo ni 3D, sin textos/cifras/marcos/cuadrículas, fondo 100 % transparente incluyendo espacios vacíos interiores procesado con `--mode=ink`, peso inferior a `150 KB`). Ver detalles en `docs/animaciones-png/README.md`.

Las 4 lecciones del tema (`fq4-07` a `fq4-10`) usan `<Sketch>` a través de `src/components/lesson/notebook/fq4/tema3-sketches.tsx`: reutilizan tres dibujos ya listos de otros temas y definen tres dibujos propios pendientes (con reserva vectorial completa en SVG mientras no se generen los PNG).

## PNG reutilizados (`listo`)

| Archivo (`public/lesson/notebook/…`) | Estado | Origen | Lecciones | Uso en la hoja |
|---|---|---|---|---|
| `atomo-fq3/sal-cristal.png` | listo | `atomo-fq3` | `L07Ionico`, `L09Metalico` | Cristales cúbicos de cloruro de sodio ilustrando redes iónicas y fragilidad frente a golpes. |
| `trabajo-cientifico-fq3/atomo.png` | listo | `trabajo-cientifico-fq3` | `L07Ionico` | Esquema atómico acompañando la transferencia inicial de electrones entre metal y no metal. |
| `sistemas-2eso/taza-cafe.png` | listo | `sistemas-2eso` | `L10Intermoleculares` | Taza con vapor ilustrando la ebullición del agua venciendo las fuerzas intermoleculares. |

## Encargos específicos del tema (`pendiente`)

| Archivo (`public/lesson/notebook/enlace-fq4/…`) | Estado | Proporción | Entregar a | Se ve a | Lecciones | Contenido | Notas de estilo |
|---|---|---|---|---|---|---|---|
| `cable-cobre.png` | pendiente | 5 : 4 | 256 × 205 | 40–46 px | `L09Metalico` | Pequeña bobina enrollada de hilo de cobre con dos extremos sueltos, sin etiquetas ni texto. | Contorno negro irregular, espiras rayadas en tono naranja-cobre y fondo 100 % transparente incluidos los huecos centrales, `< 150 KB`. |
| `martillo-cristal.png` | pendiente | 1 : 1 | 256 × 256 | 28–34 px | `L09Metalico` | Martillo sencillo de laboratorio/taller en diagonal con mango de madera y cabeza metálica, sin chispas con texto ni cifras. | Trazo negro de apuntes, mango rayado en ocre/madera y cabeza rayada en gris azulado; fondo transparente, `< 150 KB`. |
| `hielo-flotando.png` | pendiente | 4 : 5 | 205 × 256 | 34 × 38 px | `L10Intermoleculares` | Vaso sencillo transparente con agua hasta la mitad y un cubito de hielo flotando en la superficie, sin letras ni números. | Contornos negros irregulares, agua rayada suavemente en azul claro y cubito azul pálido casi blanco; fondo e interior vacío arriba transparentes, `< 150 KB`. |
