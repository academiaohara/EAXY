# Expresión Gráfica (1.º) — temario, formato de lección y decisiones

**Estado (26-12-2026): en la plataforma, pendiente de que el usuario lo revise.** 8 temas, 45 lecciones y 69 ejercicios resueltos; sin test. Lo que sigue es el plan con el que se produjo.

**Decisiones del usuario (27-12-2026):** confirmadas las decisiones 1 (libreta con hojas de lámina) y 2 (pieza girable en SVG), ya aplicadas.

**Ampliación (27-12-2026):** todo lo que este documento da como «fuera» (salvo el laboratorio) tiene ya lección y ejercicio: 7 lecciones (egr1-06/07/08, egr4-06/07, egr6-05, egr7-08) y 7 ejercicios. Contenido general, no sacado de exámenes ni apuntes; pendiente de revisión. Datos en `notebook/uni-extra/egr.tsx` y `ej-egr.ts`; plantilla en `LeccionDatos.tsx`.

Slug: `expresion-grafica`. Prefijo de claves: `egr<N>-0k` (libre en `notebook/registry.ts`). Carpeta: `notebook/uni-egr/`.
Propuesta inicial del 25-12-2026.

Fuentes: carpeta local «Expresión gráfica» (fuera de git), 47 PDF vistos todos como imagen: exámenes de conjuntos con
solución (21 págs.), un examen reciente en dos ejercicios, un examen de CAD, 8 prácticas de tablero (diédrico, acotado,
vistas), 11 láminas de cortes, 12 láminas de despiece y ejercicios de sistema acotado.

## 1. Qué se pregunta en el examen

Hay **8 ejercicios de examen**: 5 conjuntos antiguos, 2 ejercicios de un examen reciente y 1 examen de CAD. Son pocos: las
frecuencias orientan, no prueban.

| Ejercicio | Qué pide | Puntos |
| --- | --- | --- |
| Cilindro neumático | Despiece: tapas, eje, camisa, pistón; ajustes y rugosidad en la solución | No se lee |
| Mordaza | Despiece: base, mordaza móvil, placa, husillo, casquillo | 3 |
| Válvula con muelle | Despiece: válvula, guía, platillo, arandela y cuñas | No se lee |
| Tensor de polea | Despiece: eje, tapas, polea, separador y soporte | No se lee |
| Casquillo con rueda dentada | Despiece: rueda, casquillo, eje, tornillo, tuerca | No se lee |
| Rueda de carro (reciente) | Despiece acotado de **una** marca a escala 3:4, eligiendo cortes y detalles | 2,2 (vistas 1; acotación 1,2) |
| Biela con brazo (reciente) | Vistas con los cortes necesarios, acotación y escala | 1,2 |
| Laboratorio de CAD | Plano A4 en AutoCAD: capas, vistas, cotas, ventana a escala, cajetín, DWG y PDF | No aparece |

| Destreza | Frecuencia | Tema |
| --- | --- | --- |
| Acotar según normas | 8 de 8 | 6 |
| Dibujar una pieza en corte (en el de CAD ya viene dado) | 8 de 8 | 5 |
| Sacar una pieza de un plano de conjunto | 6 de 8 | 7 |
| Pieza de revolución entre las pedidas | 6 de 6 despieces | 5 y 7 |
| Roscas en alguna pieza del conjunto | 5 de 6 despieces (en la válvula, no) | 7 |
| Ajustes o rugosidad en la solución | 4 de 6 despieces (en la mordaza y en el reciente, no) | 7 |
| Plano en CAD | 1 de 8 | 8 |
| Diédrico y sistema acotado | **0 de 8** | 1, 2 y 3 |

- **El examen sale de las láminas.** La rueda de carro es la lámina de despiece 1-1; la biela, la lámina de cortes 18; la pieza
  de CAD, el ejercicio 10 de la hoja de laboratorio; el tensor de polea, la lámina 4. Son 4 de 8 ejercicios.
- **El reciente no lleva escrita la palabra «examen».** Son dos hojas («Ejercicio 1» y «Ejercicio 2») con puntos y casilla de
  calificación; se cuentan como examen por eso.
- **Falta una parte del examen.** Los puntos visibles suman 3,4 en el reciente y 3 en uno antiguo. No está el resto, que
  seguramente incluye diédrico y acotado: sus láminas llevan casilla de calificación y una se titula «Prácticas
  evaluables». Es una deducción. No constan duración, peso del CAD ni nota mínima.
- **No son dos asignaturas.** Cubiertas y terrenos son las prácticas 5 y 6 de la misma serie que diédrico (1 a 4) y vistas
  (7 y 8). Una lámina lleva cabecera de otra titulación, pero con los mismos ejercicios. Se deja todo en una asignatura.
- En los exámenes antiguos el texto está borrado por el escaneado: se ven el conjunto y la solución, no las instrucciones.

**¿Tiene test?** No: `theoryExam: "ninguna"`. Todo es dibujar. Sin test por tema ni simulacro de test; en su lugar,
**láminas de examen** con tiempo orientativo propio, que se avisará de que no es el oficial.

## 2. Temas propuestos (8 temas, 45 lecciones)

Siguen el orden del curso (diédrico, acotado, vistas, cortes, conjuntos), para que el alumno lo use semana a semana. El peso y
el orden de **producción** los marca el examen (apartado 9). P = prioridad
según los 8 ejercicios vistos: en los temas 1 a 3 ninguna es alta, porque no salen en ninguno. Dentro de ellos van primero las
lecciones que repiten un problema de práctica (las que llevan comillas, plegado, desarrollos, cubiertas y carretera).

| Lección | Qué sabrá hacer | P |
| --- | --- | --- |
| **1. Diédrico: puntos, rectas, planos e intersecciones** (5) | | |
| Punto, recta y plano sin línea de tierra | Leer cotas y alejamientos relativos | media |
| Pertenencia a un plano | Hallar la proyección que falta con una recta auxiliar; horizontal y frontal del plano | media |
| Cruce y visibilidad | Decidir qué recta pasa por delante | media |
| Intersección de recta y plano, y de dos planos | Plano proyectante auxiliar y partes ocultas | media |
| Secciones y rectas que atraviesan cuerpos | Cortar prisma y pirámide con un plano proyectante | baja |
| **2. Diédrico: medir y desarrollar** (8) | | |
| Longitud de un segmento por giro | «Longitud de los vientos de un mástil» | media |
| Distancia de un punto a una recta | «Conectar una tubería a 90°» | media |
| Cambio de plano | Poner una recta o un plano de canto | media |
| Ángulo de un plano con el horizontal | Por la línea de máxima pendiente y giro | media |
| Verdadera forma y ángulo entre dos rectas | Abatir; «ángulo de una tubería acodada» | media |
| Ángulo de plegado de una chapa | Arista de punta y sección recta | media |
| Circunferencia en un plano inclinado | Ejes de la elipse y 8 puntos | media |
| Desarrollos de conducto prismático y cono truncado | Sección recta, generatrices y ángulo 360·r/g | media |
| **3. Sistema acotado** (6) | | |
| Recta: graduar, pendiente e intervalo | Pasar entre pendiente, tanto por ciento, grados e intervalo | media |
| Plano por tres puntos | Horizontales, línea de máxima pendiente y cota de un punto | media |
| Recta de pendiente dada en un plano | Arco de radio igual al intervalo | media |
| Cubierta de un edificio | Bisectriz si las pendientes son iguales; horizontales si no | media |
| Cubierta con patio y faldón en verdadera forma | Dos familias de vertientes y abatimiento | media |
| Carretera: desmonte, terraplén y perfil | Taludes en tramo recto y curvo; perfil del eje | media |
| **4. Vistas y perspectiva** (5) | | |
| Correspondencia entre vistas | Colocar alzado, planta y perfil en primer diedro | alta |
| Vistas de una pieza desde su isométrico | Croquis con todas las ocultas | media |
| Tercera vista a partir de dos | Llevar profundidades a 45° | media |
| Isométrica y caballera desde las vistas | Dibujar la pieza con un agujero | media |
| Escala, líneas y formato | Averiguar la escala de una lámina con una cota; cajetín | alta |
| **5. Cortes y secciones** (6) | | |
| Corte total (**piloto**) | Pasar de ocultas a corte y rayar lo que toca | alta |
| Medio corte y corte parcial | Aprovechar la simetría; rotura en un taladro | alta |
| Corte por varios planos y corte girado | Indicar A-A y alinear taladros fuera del eje | alta |
| Lo que no se corta: nervios, ejes y tornillos | Dejar sin rayar lo que manda la norma | alta |
| Sección girada o desplazada y detalle ampliado | Dibujar un chavetero y un detalle a otra escala | alta |
| Corregir una pieza mal dibujada | Hallar ocultas dentro del corte y nervios rayados | media |
| **6. Acotación** (4) | | |
| Las cotas necesarias y ninguna más | Forma, situación y total; sin repetir ni cerrar cadenas | alta |
| Diámetros, radios, taladros, roscas y chaflanes | 4 × Ø, M con su profundidad, 2 × 45° | alta |
| Dónde poner cada cota | Referencias, orden y separación; acotar sobre el corte | alta |
| Lámina completa de una pieza | Elegir vistas, corte, escala y cotas: ejercicio 2 del examen | alta |
| **7. Conjuntos y despiece** (7) | | |
| Leer un conjunto | Seguir una pieza por su rayado y decir cómo se monta | alta |
| Roscas y uniones atornilladas | Dibujar macho, hembra, agujero ciego y unión | alta |
| Elementos normalizados | Reconocer rodamiento, lengüeta, anillo, arandela, retén y engrasador | alta |
| Despiece de una pieza de revolución | Casquillo, tapa, polea y rueda dentada (dientes sin rayar, diámetro primitivo a trazo y punto): corte y vista de taladros | alta |
| Despiece de un eje | Alzado entero, sección del chavetero y detalles | alta |
| Despiece de una pieza prismática | Base o mordaza: dos o tres vistas y corte | alta |
| Ajustes, rugosidad y lista de piezas | Leer Ø20 F8/h6 y poner el acabado que toca | media |
| **8. Plano en CAD** (4) | | |
| Capas, tipos de línea y grosores | Asignar cada línea a su capa y crear las que pide el enunciado | media |
| Dibujar con precisión y editar | Coordenadas, referencias, desfase, recorte, simetría, empalme y rayado del corte | media |
| Espacio papel, ventana y escala | A4, cajetín, ventana 1:2 y sin marco; estilo de cota y acotar en el papel | media |
| Lista de comprobación del examen | Los 11 pasos del enunciado, de la plantilla al PDF | media |

Tema 1: sin línea de tierra ni trazas, como en las láminas. Los temas 5, 6 y 7 son el núcleo del examen. El 8 se examina, pero la web no puede sustituir al programa.

**Fuera:** trazas de planos y diedros 2.º a 4.º (no salen en las láminas), intersección de dos sólidos (una sola en los
apuntes), cónico, geometría plana, símbolos eléctricos y de tuberías, y norma de memoria. La LT y las trazas se citan en una
nota, para quien viene de Bachillerato.

## 3. Qué hay en School y qué sirve

Rutas desde `src/components/lesson/`. «Tal cual» se refiere a la geometría; falta el adaptador del apartado 4.

| Pieza | Ruta | Qué hace | Veredicto |
| --- | --- | --- | --- |
| Motor de diagramas | `anim/diagramas/engine.tsx` | Dibujo por pasos descrito como datos; quita lo auxiliar | **Tal cual**, con salida sin la mesa de madera |
| Modelo diédrico | `anim/diagramas/diedrico-modelo.ts` | De un punto (x, alejamiento, cota) saca espacio y épura | **Adaptar**: quitar LT y trazas. T1 y T2 |
| Fundamentos, posiciones y pertenencia | `anim/diagramas/diedrico-espacio.ts` | 38 dibujos `d12-*` en doble vista | Adaptar unos pocos. T1 |
| Intersecciones, distancias y abatimientos | `anim/diagramas/dt2-{intersecciones,paralelismo,abatimientos,diedrico}.ts` | Métodos con trazas, salvo giro, cambio de plano y distancia de punto a recta (`dt2-diedrico.ts`), que solo llevan LT | **Adaptar mucho** los de trazas: el método vale, el enunciado no. Esos tres, casi tal cual. T1 y T2 |
| Cuerpos y desarrollos | `anim/diagramas/dt2-cuerpos.ts` | Secciones y desarrollos sencillos | Adaptar. T2 |
| Acotado y terreno | `anim/diagramas/acotados-espacio.ts`, `acotados-terreno.ts` | Recta, plano, cubierta, curvas de nivel, explanación | **Tal cual** la base; falta patio y curva. T3 |
| Vistas y líneas | `anim/diagramas/normalizacion.ts` | Vistas, primer diedro, tipos de línea, formatos | Tal cual, resumido. T4 |
| Cortes, roscas, montaje, tolerancias | `anim/diagramas/dt2-normalizacion.ts` (`d2-8-*`) | Corte total y medio, secciones, rosca, conjunto simple | Adaptar: vale el código de rayado, eje y plano de corte. T5 y T7 |
| Corte por varios planos, rayado de conjuntos | `anim/diagramas/dt2-industrial.ts` | Cortes y qué no se raya | Tal cual. T5 y T7 |
| Roscas y acotación | `anim/diagramas/dt2-roscas.ts`, `acotacion.ts` | Designación, unión; cotas y símbolos | Tal cual. T6 y T7 |
| Prácticas de la mesa | `bench/construcciones.tsx`, `construcciones-*.ts` | Construcción como datos → animación y práctica guiada con compás y escuadra | **Adaptar**: lo más valioso para T2 y T3 |
| Construcciones ya hechas | `bench/construcciones-dt2-{diedrico,distancias,intersecciones,cuerpos}.ts`, `construcciones-acotados.ts` | Giro, cambio de plano, abatimiento, distancia, desarrollo de pirámide, graduar, cubierta, perfil | Giro, cambio de plano y acotado, casi tal cual; el resto usa trazas |
| Práctica del perfil a 45° | `bench/construcciones-normalizacion.ts` | Tercera vista de una pieza | Tal cual. T4 |
| Exploradores | `slide/tools/Dt*Tools.tsx` | Herramientas con deslizadores | **No sirven** (ninguna lección de Dibujo Técnico los usa ya); se aprovecha su cálculo puro |
| Vistas de un bloque escalonado | `technical-drawing/model.ts`, `TechnicalSheet.tsx` | Contornos vistos y ocultos, cota y cajetín | Adaptar: semilla de la lámina. T4 |
| Escena 3D en SVG | `notebook/uni-calc/superficie.tsx` | Proyección con azimut y elevación, caras ordenadas | Adaptar para el visor de piezas |
| Arrastre accesible | `notebook/interactivos/Agarre.tsx` | Asa con ratón y teclado | Tal cual |

Las lecciones de School (`src/data/lessons/dibujo-tecnico-*`) sirven de guion, no se enlazan: tratan casos de libro, no
las piezas y los enunciados de este examen. **No hay nada** para despiezar, acotar con corrección, elegir un corte,
rodamientos en plano, detalle ampliado ni pieza girable.

## 4. Cómo se conecta con University

- **University:** `catalog.ts` da `notebook: "clave"` → `universidad/expresion-grafica/[tema]/[leccion]/page.tsx` →
  `vistas/uni-egr.tsx` → componente con `Notebook` (hojas, pasos, «Comprobar», tutor, progreso).
- **School, Dibujo:** lección en datos → pasos `slide` o `bench_task` → `SlideBlocks` / `BenchTaskStep` → `SlideBench`, dentro
  del reproductor de School, con su propio pie y su propio guardado.

**Diagramas:** fácil. `buildDiagrama(clave).render(beat)` devuelve un SVG y sus textos; una hoja lo dibuja con su paso. Falta una
variante sin mesa de madera ni colores de School. Riesgo bajo.

**Hoja de lámina:** cabe sin tocar la carcasa. `Notebook` pinta lo que devuelve cada lección: basta no usar `.nb-columns` para
tener todo el ancho de la hoja (proporción 1,7; `notebook.css:11` y `:152`). El reto cuenta con `done` en su página
(`notebook.tsx:350`), «Comprobar» es `CheckButton` (`:84`) y el dibujo se guarda con `useNotebookState` (`state.ts:76`). Tres
avisos: la cuadrícula de la hoja se tapa con un fondo blanco propio; la lámina lleva `data-notebook-interactive`, para que las
flechas no pasen de hoja; y «Resolver» solo sale si hay solución en `solutions.json`, una por clave de lección (`solution.tsx`).

**Mesa de dibujo:** se puede montar `SlideBench` en una hoja, rodeado de `BenchPracticeContext` para saber cuándo se
termina. Riesgo medio, por cuatro motivos:
1. `BenchShell` trae su columna de texto y sus botones de paso, que chocan con los de la libreta.
2. Solo guarda «superado», no lo dibujado; «Resolver» no funciona porque lee `solutions.json`.
3. Las escenas están en listas cerradas de School (`CONSTRUCCIONES`, `BENCH_STEPS`, `ETIQUETAS`).
4. La práctica es guiada: solo admite la acción válida. Sirve para aprender un método, no para examinar.

Archivos afectados: nuevo `uni-egr/mesa.tsx` (adaptador), `bench/scenes.tsx` (`BenchShell` con modo sin botones),
`bench/construcciones.tsx` (aceptar una construcción por props), `anim/diagramas/engine.tsx` (salida sin mesa) y los
registros habituales de University. Los tres de School los comparte Dibujo Técnico: cambio opcional, con el valor actual
por defecto y sus tests (`bench-scenes`, `construcciones`, `diagramas`) en verde.

## 5. Formato recomendado: la libreta con hojas de lámina

**Recomendación:** seguir en la libreta de University (mismo índice, tutor y progreso) y añadirle un tipo de hoja nuevo, la
**lámina**: papel blanco a todo el ancho, líneas normalizadas y herramientas de dibujo. Cada lección lleva:

1. **El problema** (1 hoja): el enunciado como cae en el examen, con la pieza delante.
2. **Cómo se ve** (1 o 2 hojas): la pieza o la maqueta de planos junto a su dibujo, por pasos.
3. **Cómo se dibuja** (1 hoja): el procedimiento paso a paso. Sustituye a «Cómo se calcula».
4. **Tu lámina** (1 hoja): el alumno construye y la web corrige.
5. **En papel** (cuando toca): lámina para hacer a mano, con solución por capas y lista de comprobación.

Contornos regulares y tinta técnica: aquí el dibujo es la materia, así que no se usa trazo manuscrito en las vistas.

**Descartado:**
- *Llevar a University el reproductor de diapositivas de School*: dos navegaciones, dos progresos y dos aspectos en una misma
  asignatura, y seguiría sin haber práctica de cortes, acotación ni despiece.
- *Un CAD libre con visor 3D completo*: mucho esfuerzo, y no corrige lo que puntúa (qué corte, qué cotas). Añadiría una
  dependencia pesada.

**3D:** no hay librería 3D en `package.json` y no hace falta. Basta SVG propio: sólidos por caras, 3 o 4 posiciones y giro
arrastrando la pieza. Cubre prismas, cilindros y piezas de revolución. Los agujeros que se cruzan se ordenan mal con este
método: esas piezas se muestran cortadas o en posiciones fijas ya comprobadas. School decidió no tener 3D interactivo
(`dt-migracion-formato.md`); aquí se limita a los temas 4, 5 y 7.

### Cada tipo de tarea

| Tarea | Cómo se explica | Qué practica en pantalla | Corrección automática |
| --- | --- | --- | --- |
| Problema de diédrico | Espacio y épura a la vez; una línea por paso | Construye con escuadra y compás, primero guiado y después eligiendo él la línea siguiente | Fiable: punto final y rectas, con tolerancia |
| Sacar vistas | Pieza girable; cada cara se ilumina en las tres vistas | Traza con imán a la rejilla; cambia cada línea entre vista, oculta y eje | Fiable: compara tramos y tipo; señala los que faltan y los que sobran |
| Elegir y dibujar un corte | El plano atraviesa la pieza y se retira la mitad | Coloca el plano A-A en la planta; pulsa zonas para rayar; convierte ocultas o las borra | Fiable: zonas y líneas. Se admiten varios cortes válidos |
| Acotar | Se acota una pieza pensando en fabricarla | Pone cotas entre aristas o ejes; la cifra sale sola, nunca se teclea | Bastante fiable: el conjunto debe fijar la forma sin repetir. La colocación solo da avisos |
| Corregir una pieza | Mal y bien, lado a lado | Pulsa el error y lo arregla | Fiable |
| Leer un conjunto | Al pulsar una marca, la pieza se separa | Pinta todas las zonas de una pieza; empareja marcas y elementos | Fiable |
| Despiece | Se aísla, se quita lo ajeno, se elige corte, se dibuja y se acota | Completa el contorno que tapaban otras piezas; elige vistas; pone cotas y rosca | Por fases. La lámina entera, en papel |
| Ajustes y rugosidad | Zonas de tolerancia dibujadas | Encaja eje y agujero; coloca el acabado en la superficie que ajusta | Fiable |
| Cubiertas | Las vertientes suben a la vez; se ven las horizontales | Traza las limas a partir de las horizontales | Fiable: nudos y aristas |
| Terrenos | Curva de nivel contra horizontal del talud de igual cota | Marca los cortes; la web los une | Fiable en los puntos; el perfil, igual |
| CAD | Pantallas dibujadas, sin copiar las del programa | Asigna líneas a capas; elige la escala de la ventana | Fiable en eso; el DWG, no: lista de comprobación |

**En papel, y no en pantalla:** la lámina completa a escala, el croquis a mano, la limpieza y el reparto del espacio. La
solución se abre por capas (ejes, contorno, corte, rayado, cotas) y la lista señala lo que suele restar puntos. No se
corrige con foto: la corrección automática no sería fiable.

**Ejercicios resueltos:** mismo cuaderno (`ExerciseSheet`), con la figura avanzando por pasos; ya sabe hacerlo
(`figures[i]({ beat })`). Tutor de dudas igual que en las demás.

## 6. Lección piloto: «Corte total» (`egr5-01`)

Pieza propia, del tipo de las láminas 16 y 17: brida ovalada con un cilindro, agujero central escalonado y dos taladros.
Es la mejor prueba: los cortes salen en todos los exámenes y obliga a tener pieza, lámina, tipos de línea, rayado y papel. No
prueba el diédrico, que tiene motor en School y se valida aparte con `egr2-01`.

| Pantalla | Qué se ve | Qué hace el alumno |
| --- | --- | --- |
| 1. El problema | Alzado lleno de ocultas y planta. «Dale el corte que mejor la defina» | Gira la pieza para buscar los agujeros |
| 2. Por dónde se corta | Planta con el plano A-A; la pieza se abre | Avanza 3 pasos: plano, se retira la mitad, se mira |
| 3. Qué cambia en el alzado | La misma vista antes y después | Avanza: ocultas a vistas, rayado, ejes, aristas del fondo |
| 4. Cómo se dibuja | Cinco pasos y los dos fallos típicos: ocultas que sobran y arista olvidada tras el agujero escalonado | Avanza paso a paso |
| 5. Tu lámina | Otra pieza, con tres taladros en un mismo plano; el plano está sin poner | Coloca el plano, cambia líneas y raya. «Comprobar» marca en ámbar lo que falta y en rojo lo que sobra |
| 6. En papel | Pieza nueva con una sola cota | Halla la escala, dibuja y acota; abre las capas y repasa la lista |

**Cómo corrige la hoja 5.** Cada pieza trae en sus datos los planos admitidos y, para cada uno, la lista de tramos del alzado con
su tipo (vista, oculta, eje o nada) y las zonas que se rayan. «Comprobar» mira primero el plano: si no pasa por los ejes de los
taladros, avisa y no corrige lo demás. Después compara tramo a tramo y zona a zona con la solución de ese plano. `done` es
verdadero solo si no falta ni sobra nada. La hoja 6 no se corrige: cuenta al verla.

**Se da por válido** si 3 o 4 estudiantes terminan la hoja 5 sin ayuda externa y dibujan bien la 6 en papel, y si una
segunda pieza se añade solo con datos, sin código nuevo.

**Piezas nuevas, de menos a más esfuerzo:**
1. `linea.tsx`: tipos y grosores normalizados, rayado de un contorno, plano de corte, cota y rosca. Pequeño (parte de `dt2-normalizacion.ts`).
2. `capas.tsx`: solución por capas y lista de comprobación. Pequeño.
3. `pieza.ts`: pieza como datos (vistas, zonas de corte, sólido) con test de correspondencia entre vistas. Medio.
4. `lamina.tsx`: hoja ancha, imán, paleta de líneas, rayar zonas, deshacer, guardar y corregir. Medio-alto; es la base de todo.
5. `visor.tsx`: pieza girable en SVG, con corte. Medio-alto; si se retrasa, la piloto sale con vistas fijas.

Después de la piloto: `mesa.tsx` (adaptador de School; medio), `acotar.tsx` (medio-alto), `conjunto.tsx` (marcas, aislar
pieza, contorno tapado; alto) y `terreno.tsx` (medio).

## 7. Banco de ejercicios (aproximado)

| Tema | Material | Utilizables |
| --- | --- | --- |
| 1 | Cuaderno de diédrico: unas 40 resoluciones por pasos **sin enunciado** | Unos 15, reescribiendo el enunciado |
| 2 | Prácticas 1 a 4, con solución y variantes | 11–14 |
| 3 | Fundamentos 4, cubiertas 4 + 1, terrenos 1 + 1, con solución | 11 |
| 4 | Práctica 7 (sin solución) y 8 (tres piezas; solución de una) | 4; faltan unos 6 propios |
| 5 y 6 | Láminas 15 a 25: un corte dado, 6 de elegir cortes, 4 de corregir | 11, más la biela, que repite la 18 |
| 7 | 4 conjuntos con 18 marcas, resueltos, y 5 conjuntos de examen | Unas 18 marcas y 4 conjuntos nuevos |
| 8 | Hoja de laboratorio (10) y un examen, que repite la pieza 10 | 10 |

Las láminas son de terceros: se redibujan con otras medidas y otra forma, no se copian. Duplicados: la solución de la práctica 6
está dos veces y `Conjuntos.pdf` repite las láminas de despiece con bocetos sin acotar.

## 8. Errores de las fuentes que no hay que copiar

- **Práctica 6, perfil longitudinal:** el eje repite 270. Con líneas cada 5 m, la inferior es **260**.
- **Despiece 2-1 (bomba):** la nota pone los 4 taladros en la marca 2, pero en el conjunto la 2 es el separador y la tapa con
  taladros es la **7**. La solución rotula «Marca 2» las dos piezas.
- **Despiece 2-3:** pide la marca 12 y habla de 8 taladros. Se dibuja el eje, que en el conjunto es la **marca 1** y no tiene
  taladros; el 12 señala el chavetero.
- **Plano de CAD entregado (`Exam`):** alzado y perfil no están alineados, faltan cotas (entre otras, los totales 60 y 85) y los
  agujeros van acotados por radio, no por diámetro. Es un trabajo de alumno, no una solución.
- **Pieza del examen de CAD:** la arista vertical que separa 24 y 18 cruza el rayado del corte parcial y no se explica en la otra
  vista. No se usa hasta aclararla.
- **Lámina 16 en `Cortes.pdf`:** la base se acota 96. A la escala del enunciado (96 mm en el alzado) mide unos **67**, como en
  `Piezas-dibujo-resueltas`.
- **Escalas 1:3, 1:4 y 3:4:** no son normalizadas (ISO 5455). Si el enunciado las da, se usan; al elegir, 1:2 o 1:5.
- **Símbolos antiguos:** triángulos de acabado y grados N5 a N9. Se enseña Ra y se da la equivalencia (N6 = 0,8 µm; N7 = 1,6 µm).
- **Cuaderno de diédrico:** dice qué línea trazar y nunca por qué. Sirve la secuencia, no la explicación.
- Las soluciones a lápiz se midieron con regla sobre fotocopia: sus cotas son aproximadas.

Comprobado y correcto: intervalos de las prácticas 5 (0,8 y 1 cm) y 6 (4 m), y ángulo del cono desarrollado (120° en las dos variantes).

## 9. Orden de producción

Piloto `egr5-01` y prueba con estudiantes; **no se produce en serie hasta aprobarla**. Después: resto del 5 y tema 6 (con
`acotar.tsx`) → tema 7 (con `conjunto.tsx`), el ejercicio con más puntos visibles → tema 4, que reutiliza la lámina → temas 2 y 1,
con el adaptador de la mesa → tema 3 → tema 8.

## 10. Decisiones pendientes del usuario

1. **Formato:** ¿libreta con hojas de lámina? Recomendado: sí, empezando por la piloto.
2. **Pieza girable en SVG:** en School se descartó el 3D interactivo. Recomendado: permitirla aquí, solo en los temas 4, 5 y 7.
3. **¿Puedes conseguir un examen teórico completo?** Es lo que más cambiaría el plan: diría cuánto valen diédrico y acotado.
   Mientras tanto se mantienen, detrás de cortes, acotación y despiece.
4. **CAD:** ¿lecciones con nombres de órdenes de AutoCAD o genéricas? Recomendado: AutoCAD, porque el examen lo nombra.
