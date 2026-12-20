# libreta-reacciones-fq4 — Física y Química 4.º ESO · 05 Reacciones químicas y estequiometría

Estilo: **garabato de apuntes de estudiante en libreta** (referencia `docs/animaciones-png/referencia-libreta-garabato.png`; contornos negros ligeramente irregulares y naturales, coloreado mediante rayados imperfectos con lápices o bolígrafos de color, formas simples sin realismo ni 3D, sin textos/cifras/marcos/cuadrículas, fondo 100 % transparente incluyendo espacios vacíos interiores procesado con `--mode=ink`, peso inferior a `150 KB`). Ver detalles en `docs/animaciones-png/README.md`.

Las 6 lecciones del tema (`fq4-17` a `fq4-22`) usan `<Sketch>` a través de `src/components/lesson/notebook/fq4/tema5-sketches.tsx`: reutilizan cuatro dibujos ya listos de otros temas y definen cuatro dibujos propios pendientes (con reserva vectorial completa en SVG mientras no se generen los PNG).

## PNG reutilizados (`listo`)

| Archivo (`public/lesson/notebook/…`) | Estado | Origen | Lecciones | Uso en la hoja |
|---|---|---|---|---|
| `atomo-fq3/globo-helio.png` | listo | `atomo-fq3` | `L17MolGases` | Globo de gas acompañando el volumen molar en condiciones normales (`22,4 L`). |
| `algebra-2eso/balanza-pesas.png` | listo | `algebra-2eso` | `L17MolGases`, `L18Estequiometria` | Balanza comparando masas de 1 mol (`18 g` frente a `32 g`) y conservación de la masa. |
| `ecuaciones-2eso/pesa.png` | listo | `ecuaciones-2eso` | `L18Estequiometria` | Pesa de laboratorio junto al pesaje de magnesio (`48 g`). |
| `atomo-fq3/sal-cristal.png` | listo | `atomo-fq3` | `L21Neutralizacion` | Cristal de sal (`NaCl`) formado en la neutralización ácido-base. |

## Encargos específicos del tema (`pendiente`)

| Archivo (`public/lesson/notebook/reacciones-fq4/…`) | Estado | Proporción | Entregar a | Se ve a | Lecciones | Contenido | Notas de estilo |
|---|---|---|---|---|---|---|---|
| `llama-fuego.png` | pendiente | 5 : 6 | 210 × 256 | 46 × 54 px | `L20Combustion` | Llama sencilla estilizada en el centro del triángulo del fuego, sin textos ni leños complejos. | Contorno negro irregular, exterior rayado en rojo/naranja y corazón amarillo; fondo transparente, `< 150 KB`. |
| `limon-ph.png` | pendiente | 6 : 5 | 256 × 210 | 36 × 30 px | `L21Neutralizacion` | Medio limón visto de lado mostrando los gajos amarillos, sin letras ni cifras. | Trazos negros naturales, pulpa rayada en amarillo vivo; fondo transparente, `< 150 KB`. |
| `botella-lejia.png` | pendiente | 4 : 5 | 205 × 256 | 34 × 42 px | `L21Neutralizacion` | Botella doméstica sencilla con tapón y asa lateral representando un producto básico, sin etiquetas con texto. | Contorno negro de apuntes, cuerpo rayado suavemente en azul claro; fondo e interior del asa transparentes, `< 150 KB`. |
| `pila-redox.png` | pendiente | 4 : 5 | 205 × 256 | 34 × 42 px | `L22Redox` | Pila cilíndrica vertical con borne superior, sin signos +/− ni marcas. | Trazo negro irregular, parte superior rayada en rojo y cuerpo en amarillo/naranja suave; fondo transparente, `< 150 KB`. |
