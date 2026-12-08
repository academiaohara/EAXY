# acotados-uso — Dibujo Técnico I · Tema 13 (planos acotados) · Lección 1, diapositiva «Para qué sirve el sistema»

Diagrama `d13-uso` (`src/components/lesson/anim/diagramas/acotados-terreno.ts`). A la izquierda, bajo el rótulo «El terreno»,
se ve **una colina de verdad dibujada**; a la derecha, su **plano acotado** (curvas de nivel 10, 20, 30 y 40 con sus cotas).
En los pasos siguientes aparece sobre el plano un camino recto que cruza la ladera: en el centro va en **desmonte** (trinchera
excavada en la colina) y en los extremos, en **terraplén** (relleno de tierra). El PNG es el paisaje que el alumno debe reconocer
en ese plano: la misma colina y el mismo camino, vistos en perspectiva.

Mientras falta el PNG se dibuja la colina con formas vectoriales (un contorno verde sobre un paralelogramo gris). Cuando exista,
la sustituye sin tocar código: el diagrama usa el elemento `img(...)` del motor, que funciona como `<Sprite>`.

| Archivo (`public/lesson/anim/acotados-uso/…`) | Estado | Proporción | Generar a | Entregar a | Se ve a | Contenido | Notas de estilo |
|---|---|---|---|---|---|---|---|
| `colina.png` | hecho | 34 : 21 | 1632 × 1008 | 680 × 420 | 330–360 px de ancho | **Una sola colina** redondeada y algo asimétrica (ladera izquierda-delantera más empinada, ladera derecha-trasera más suave), vista en perspectiva **desde delante y un poco desde arriba** (unos 30° sobre el horizonte), sobre una pequeña **parcela de terreno llano** en forma de paralelogramo que se aleja hacia el fondo a la derecha (como una losa vista en perspectiva caballera). La cima queda algo a la izquierda del centro. Un **camino de tierra recto** cruza la ladera delantera de izquierda a derecha subiendo suavemente hacia el fondo: en el tramo central atraviesa la colina en una **trinchera** (corte con dos paredes inclinadas de tierra desnuda a los lados), y en los dos extremos va sobre un **terraplén** (un lomo de tierra con taludes inclinados, más alto que el suelo de alrededor). Hierba corta en la colina; tres o cuatro arbustos pequeños como mucho. **Nada más**: sin casas, coches, personas, cielo, nubes, sol, montañas al fondo, ni líneas de nivel dibujadas. | Estilo libro de Bachillerato (dibujo, no foto), contorno fino marrón oscuro #3b2a1e de grosor uniforme, colores planos con una sola capa de sombreado suave. Hierba verde apagado #8fb573 con sombra #6f9a58 (que no compita con el verde #2f9e6a de las líneas del diagrama); tierra del camino, trinchera y terraplén #c9a46a con sombra #a9834e; parcela llana #d9d4c3. **Fondo transparente real**: fuera de la parcela y la colina no hay nada. Se verá sobre papel crema (#fbf8f0), así que evita blancos y cremas en el borde de la silueta. Sin texto, cifras ni flechas. Deja el 4 % de margen por cada lado. |

## Comprobación

- Canal alfa y esquinas transparentes; 680 × 420 exactos; menos de 150 KB.
- Reducido a 340 px de ancho se distinguen la colina, el camino, la trinchera del centro y los terraplenes de los extremos.
- La colina ocupa más o menos el 70 % del ancho y el 75 % del alto, con su base apoyada en la parcela.
