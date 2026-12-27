# Álgebra Lineal (1.º) — temario, exámenes y fuentes

Fuente: `Downloads/OneDrive_1_20-12-2026/Álgebra/` (local, fuera de git): apuntes de varios alumnos, transparencias
antiguas del profesor, hojas de problemas resueltas y seis exámenes. Contenido **genérico**: sin universidad, grupos
ni fechas (igual que Cálculo).

## 1. Índice de contenido teórico

**Tema 1. Números reales y complejos**
1.1. Propiedades básicas y operaciones fundamentales: ℝ y ℂ como cuerpos; forma binómica, trigonométrica,
polar y exponencial; conjugado, módulo y argumento principal; suma, producto, cociente; potencias (De Moivre);
raíces n-ésimas y su polígono regular; fórmula de Euler; polinomios con coeficientes reales (raíces conjugadas).

**Tema 2. Sistemas de ecuaciones lineales y matrices**
2.1. Matrices y propiedades básicas (tipos, operaciones, traspuesta, simétrica, inversible); escalonada y
escalonada reducida; rango. Determinante: definición, propiedades, desarrollo por adjuntos.
2.2. Método de Gauss; teorema de Rouché-Frobenius; discusión con parámetros; sistemas homogéneos. Cálculo de la
inversa por Gauss-Jordan.

**Tema 3. Espacios vectoriales**
3.1. Estructura de espacio vectorial (ℝⁿ, ℝₙ[x], Mₘₓₙ).
3.2. Combinación lineal; dependencia e independencia; sistema generador; base y dimensión; coordenadas; teorema de
la base incompleta; cambio de base.
3.3. Subespacios: caracterización; ecuaciones paramétricas ↔ implícitas; suma, intersección, Grassmann; suma
directa y subespacio suplementario.

**Tema 4. Aplicaciones lineales**
4.1. Definición y propiedades (imagen de combinaciones, de sistemas libres y ligados); determinación por las
imágenes de una base.
4.2. Matriz asociada respecto de dos bases; cambio de base (B = Q⁻¹AP); matrices equivalentes y semejantes;
composición.
4.3. Núcleo e imagen (bases e implícitas); dim Ker + dim Im = dim V; inyectiva, suprayectiva, biyectiva;
antiimagen.

**Tema 5. Diagonalización**
5.1. Valores y vectores propios; polinomio característico; subespacios propios.
5.2. Multiplicidad algebraica y geométrica; criterio de diagonalización; P⁻¹AP = D; valores propios complejos.
5.3. Sistemas de ecuaciones diferenciales lineales Y′ = AY: sistema fundamental de soluciones, solución general,
problema de valor inicial, valores propios complejos → soluciones reales.

**Tema 6. Geometría euclídea**
6.1. Producto escalar; matriz de Gram y su cambio de base (CᵗGC); norma, ángulo, distancia; Cauchy-Schwarz;
diagonalizar un producto escalar (método de Gauss / cuadrado escalar).
6.2. Ortogonalidad; bases ortogonales y ortonormales; Gram-Schmidt; suplemento ortogonal; operador simétrico
(GA = AᵗG); diagonalización ortogonal (teorema espectral).
6.3. Proyección ortogonal; descomponer v = proporcional + ortogonal; (mínimos cuadrados: solo de ampliación, no cae).

## 2. Qué cae en los exámenes (6 exámenes revisados)

Formato: dos parciales (1.º = Temas 1–4; 2.º = Temas 5–6) y extraordinaria con todo. 4 de los 6 abren con
**«Justificar si es cierto o falso»** (4–5 afirmaciones teóricas). El resto son problemas largos.

| Tema | Aparece en | Lo que se pregunta (hay que explicarlo a fondo) |
|---|---|---|
| 1 | 5/5 con Tema 1 | **Raíces n-ésimas** y su dibujo (en casi todos); operar en binómica/exponencial; hallar a para que un cociente sea **real o imaginario puro**; **polinomio de coeficientes reales** con una raíz compleja dada; V/F sobre raíces. |
| 2 | 5/5 | **Discutir un sistema con parámetros** (Gauss + Rouché) y resolver; rango de una matriz con parámetros; **homogéneo con solución no nula**; V/F con determinante. La inversa no se pregunta sola. |
| 3 | 5/5 | ¿Es **subespacio**? (V/F); base; **paramétricas ↔ implícitas**; **suma e intersección**, Grassmann, ¿suma directa?; **suplementario** y descomponer un vector; **cambio de base** (también en ℝ₃[x] y M₂). |
| 4 | 4/5 | **Matriz asociada** a partir de datos sueltos («e₁+e₃ ∈ Ker, T(e₁+e₂) = …») y respecto de otras bases; **Ker e Im** (base e implícitas); inyectiva/suprayectiva/biyectiva; imagen y antiimagen de un vector. |
| 5 | 4/4 del 2.º parcial | ¿**Diagonalizable**? según multiplicidades (a veces solo con datos parciales); base de vectores propios y P; **sistema de EDO** con valores propios **complejos** (está en todos). |
| 6 | 4/4 | **Matriz de Gram a partir de condiciones** (normas, ángulos, ortogonalidad, proyecciones); Gram en otra base; **¿operador simétrico respecto de un producto no canónico?**; **base ortonormal que diagonalice** T; proyección ortogonal; suplemento ortogonal; Gram-Schmidt. |

Prioridad alta (sale en casi todo): raíces n-ésimas, discusión de sistemas, subespacios (implícitas, suma,
intersección, suplementario), cambio de base, matriz asociada + Ker/Im, criterio de diagonalización, EDO con
complejos, Gram + simétrico + diagonalización ortogonal + proyección.

## 3. Fuentes: quién tiene buena teoría

| Carpeta / archivo | Qué es | Valoración |
|---|---|---|
| **Apuntes I** — `Apuntes de teoría.pdf` (49 p.) | Apuntes digitales a mano, muy limpios, con definiciones, propiedades y ejemplos | **Mejor teoría de los Temas 1–4.** Llega al inicio del 5 (diagonalización y producto escalar por Gauss). Trae conjuntos y relaciones, que no están en el temario. |
| **Apuntes III** — clase por temas (≈140 p., fotos) | Apuntes de clase completos, letra clara, muchos ejemplos | **Mejor para los Temas 5 y 6** (EDO, Gram-Schmidt, diagonalización ortogonal). Muy completos, de ellos salen ejemplos. Incluye `Ejercicios-de-examen-algebra.pdf` (12 p.). Archivos enormes (fotos). |
| `Tema1–4Impresion.pdf` | Transparencias del profesor (plan antiguo, 4 temas, sin complejos) | Teoría formal y con texto extraíble: sirve para comprobar definiciones y enunciados. Incluye operadores ortogonales y mínimos cuadrados (fuera del temario actual). |
| Apuntes IV (5 p. por tema, falta el 2) | Esquemas resumen | Útiles para los pasos de «Cómo se calcula»; no sirven como teoría principal. |
| Apuntes (inglés) — `algebra-summary.pdf` | Resumen bonito en inglés | Chuleta. `Teoria_Algebra.pdf` sale **en blanco** al renderizarlo (PDF de Inkscape); habría que abrirlo a mano para valorarlo. |
| `wuolah-free-Algebra-lineal-1…6` | Hojas de problemas impresas con solución + apuntes a mano + publicidad | **Fuente de ejercicios** por tema (1–6). La teoría a mano es irregular. |
| Apuntes II | Ejercicios resueltos de valores propios y de espacio euclídeo | Ejercicios (Temas 5–6, incluye ajuste por mínimos cuadrados). |
| `apl_lin`, `camb_base`, `descripcionRm`, `prodEscGauss`, `SistemasLineales`, `palanca` | Problemas resueltos del departamento, en texto | Ejercicios con solución (texto extraíble). |
| Apuntes V — `Algebra.pdf` (260 p.) | Ejercicios a mano en inglés, tinta clara | Prioridad baja. |
| `Formulario álgebra.pdf` | Formulario de 2 p. | Comprobar notación. |

**Propuesta:** teoría con **Apuntes I (Temas 1–4)** + **Apuntes III (Temas 5–6 y ejemplos de todos)**, contrastada
con las transparencias del profesor. Ejercicios: exámenes + hojas de wuolah + problemas del departamento +
Apuntes II.

## Decisiones (20-12-2026)

- **Examen:** `theoryExam: "test"` → test por tema y simulacro, con el formato de siempre (4 opciones). El
  «justificar si es cierto o falso» del examen se pasa a test así: «¿Cuál de estas afirmaciones es cierta?» con
  cuatro afirmaciones del tipo de las del examen. La justificación la escribimos nosotros: la explicación por pasos
  de la correcta (`steps`) y el «¿por qué no?» de cada falsa (`optionWhy`), que hace de contraejemplo.
- **Teoría:** Apuntes I (Temas 1–4) + Apuntes III (Temas 5–6), contrastados con las transparencias del profesor.
- **Orden de trabajo:** tema a tema, como Cálculo.

## En la plataforma

- Asignatura `algebra-lineal` (1.º curso, `theoryExam: "test"`). En el catálogo están los **6 temas**: cada tema de una asignatura con test necesita al menos 12 preguntas.
- **Tema 1, Números reales y complejos** (hecho el 20-12-2026, pendiente de revisión):
  - Lecciones `alg1-01` … `alg1-07` en `src/components/lesson/notebook/uni-alg/` (A01Reales … A07Polinomios). Las herramientas del plano complejo están en `plano.tsx` (`Plano`, `Vector`, `Circulo`, `Arco`, `Poligono`, `AnguloRecto`, `ArrastreRejilla`, `ArrastrePolar`, `conSub` para los rótulos r_θ). Los datos y la corrección de los retos están en `tema1.ts`, y las dudas por hoja, en `tema1-dudas.ts`.
  - Ejercicios `alg1-ejercicios`: 10 propios (`ejercicios/uni-alg/ComplejosEjercicios.tsx`) y 15 de la hoja y de parciales (`ComplejosExamen.tsx`). Las dudas por paso están en `src/lib/tutor/dudas/uni-alg1.ts`.
  - Test: 16 preguntas en `src/content/university/tests/algebra-lineal/tema-1*.ts`. Las de V/F de examen se plantean como «¿Cuál de estas afirmaciones es cierta?».
  - Test unitario: `src/tests/unit/lesson/notebook-uni-alg1.test.tsx`. Se añadió el glifo manuscrito `mathbb-C` (ℂ) en `hand-math.tsx`.
- **Tema 2, Sistemas de ecuaciones lineales y matrices** (hecho el 20-12-2026, pendiente de revisión):
  - Lecciones `alg2-01` … `alg2-07` (B01Matrices, B02Determinante, B03Propiedades, B04Rango, B05Sistemas, B06Parametros, B07Inversa). Las herramientas de matrices están en `uni-alg/matriz.tsx` (`Hoja`, `MatrizSvg`, `FlechaPaso`, `MesaFilas` para operar filas pulsando botones, `Regla` para un parámetro y `Linea` para rectas ax + by = c). Las cuentas y la corrección de los retos están en `tema2.ts`, y las dudas por hoja, en `tema2-dudas.ts`.
  - Ejercicios `alg2-ejercicios`: 11 propios (`SistemasEjercicios.tsx`) y 9 de la hoja y de parciales (`SistemasExamen.tsx`). Las dudas por paso están en `src/lib/tutor/dudas/uni-alg2.ts`.
  - Test: 16 preguntas en `tests/algebra-lineal/tema-2*.ts`. Test unitario: `notebook-uni-alg2.test.tsx`.

- **Tema 3, Espacios vectoriales** (hecho el 20-12-2026, pendiente de revisión):
  - Lecciones `alg3-01` … `alg3-07` (C01Espacio, C02Combinacion, C03Independencia, C04Base, C05CambioBase, C06Ecuaciones, C07SumaInterseccion). Reutilizan `plano.tsx` y `matriz.tsx`, sin piezas nuevas. Los retos se hacen moviendo el corte de una recta, con botones de coeficientes, en la mesa de filas, en una rejilla inclinada de la base, con la regla de un parámetro y repartiendo un vector entre dos rectas. Las cuentas están en `tema3.ts` y las dudas por hoja, en `tema3-dudas.ts`.
  - Ejercicios `alg3-ejercicios`: 11 propios (`EspaciosEjercicios.tsx`) y 7 de parciales y de problemas resueltos (`EspaciosExamen.tsx`). Las dudas por paso están en `src/lib/tutor/dudas/uni-alg3.ts`, con ids `ualg3-*`, porque `alg3-*` ya lo usa 3.º ESO.
  - Test: 16 preguntas en `tests/algebra-lineal/tema-3*.ts`. Test unitario: `notebook-uni-alg3.test.tsx`. Se añadieron los glifos manuscritos ⊕, ⟨ y ⟩ en `hand-math.tsx`.
- **Tema 4, Aplicaciones lineales** (hecho el 20-12-2026, pendiente de revisión):
  - Lecciones `alg4-01` … `alg4-07` (D01Lineal, D02Base, D03Matriz, D04CambioBase, D05NucleoImagen, D06Dimension, D07Antiimagen). Reutilizan `plano.tsx` y `matriz.tsx`. Los retos se hacen colocando T(2u − v) en la rejilla, arrastrando las imágenes de la base canónica, en la mesa de filas, en la rejilla de una base B, buscando un vector del núcleo, con botones del parámetro a y buscando una antiimagen. Las cuentas están en `tema4.ts` y las dudas por hoja, en `tema4-dudas.ts`.
  - Ejercicios `alg4-ejercicios`: 11 propios (`AplicacionesEjercicios.tsx`) y 7 de parciales y de problemas (`AplicacionesExamen.tsx`). Las dudas por paso están en `src/lib/tutor/dudas/uni-alg4.ts` (ids `ualg4-*`).
  - Test: 16 preguntas en `tests/algebra-lineal/tema-4*.ts`. Test unitario: `notebook-uni-alg4.test.tsx`. La fuente de los test no tiene ∅ ni ⊂: se escriben con palabras.
- **Tema 5, Diagonalización** (hecho el 21-12-2026, pendiente de revisión):
  - Lecciones `alg5-01` … `alg5-08` (E01Propios, E02Caracteristico, E03Subespacios, E04Criterio, E05Diagonalizar, E06Complejos, E07SistemasReales, E08SistemasComplejos). El armazón común está en `uni-alg/hojas.tsx` (`Leccion`: hojas de teoría, «Cómo se calcula» y reto; `PlanoUnidad`: plano con una marca por unidad; `Trayectoria`: curva con flecha): **usarlo también en el Tema 6**. Cuentas y corrección de los retos en `tema5.ts`.
  - Ejercicios `alg5-ejercicios`: 10 propios (`DiagonalizacionEjercicios.tsx`) y 11 de exámenes y de la hoja de problemas (`DiagonalizacionExamen.tsx`). Las dudas por paso están en `src/lib/tutor/dudas/uni-alg5.ts` (ids `ualg5-*`).
  - Test: 16 preguntas en `tests/algebra-lineal/tema-5*.ts`. Test unitario: `notebook-uni-alg5.test.tsx`. En una matriz a mano las fracciones se pisan: sacar el factor común fuera (½ por la matriz).
- **Tema 6, Geometría euclídea** (hecho el 21-12-2026, pendiente de revisión):
  - Lecciones `alg6-01` … `alg6-09` (F01ProductoEscalar, F02Gram, F03Positivo, F04Norma, F05GramSchmidt, F06Suplemento, F07Proyeccion, F08Simetrico, F09Ortogonal), con `uni-alg/hojas.tsx`. Piezas nuevas en `uni-alg/euclides.tsx` (`CurvaNivel`: vectores con x · x = c; `PlanoU` y `Vector3`: escena en perspectiva; `Sup`: superíndices t y ⊥ en SVG). Cuentas y corrección de los retos en `tema6.ts`.
  - Ejercicios: 11 propios (`EuclideoEjercicios.tsx`) y 14 de examen y hoja (`EuclideoExamen.tsx`); dudas en `src/lib/tutor/dudas/uni-alg6.ts`.
  - Test: 19 preguntas en `tests/algebra-lineal/tema-6*.ts`.
  - Con él, los 6 temas de la asignatura están en la plataforma.

## Receta para los temas 3 a 6

Cada tema se hace en una sesión nueva, copiando el Tema 2 como modelo. Prefijo de las lecciones: `alg<N>-0k`, y componentes `C01…` (Tema 3), `D01…` (Tema 4), etc. en `uni-alg/`.

1. **Contenido.** Se repasan la sección del tema en este documento y los parciales de la carpeta de fuentes. Lo que cae en examen se explica sí o sí.
2. **Lecciones** (`uni-alg/`): 5 hojas cada una, que son 3 de «Explicar» con pasos, 1 de «Cómo se calcula» (`WorkedSteps`, con un ejercicio de hoja o de examen) y 1 de reto en la hoja 5.
   - El reto se resuelve solo manipulando el dibujo (asas, botones de `MesaFilas`, `Regla`), nunca tecleando.
   - Hay que reutilizar `plano.tsx`, `matriz.tsx` y `uni-calc/grafica.tsx` antes de crear piezas nuevas.
   - Los datos y la corrección van en `tema<N>.ts`, y las dudas, en `tema<N>-dudas.ts` (una lista por hoja).
3. **Registro de las lecciones:**
   - `notebook/registry.ts` (`LESSON_NOTEBOOKS`).
   - `vistas/uni-alg.tsx` (import dinámico).
   - `src/content/university/catalog.ts`: el tema con sus `lessons`, cuyo slug es el que usa el test, y `exercises: N`.
4. **Ejercicios:** `ejercicios/uni-alg/<Tema>Ejercicios.tsx` (los propios, que exportan `EXERCISES` y `PROPIOS_COUNT`) y `<Tema>Examen.tsx` (hoja y parciales, con `source` «Examen parcial» o «Hoja de problemas; n», sin nombrar universidad ni curso).
   - Las dudas, una por paso, van en `src/lib/tutor/dudas/uni-alg<N>.ts`.
   - Se registran en `dudas/index.ts`, `tutor-doubts.tsx`, `university/exercise-books.ts` y el `BOOKS` de `university-exercise-index.test.ts`.
   - `exercise-index.ts` se genera leyendo los ficheros con un script de Python (con `PYTHONIOENCODING=utf-8`).
5. **Test:** `tests/algebra-lineal/tema-<N>.ts`, `-dudas.ts` y `-opciones.ts`, con al menos 12 preguntas, la respuesta en al menos 3 posiciones distintas y `optionWhy` a `null` solo en la correcta. Se añaden al agregador `tests/algebra-lineal.ts`.
6. **Comprobaciones:**
   - Test unitario `notebook-uni-alg<N>.test.tsx` (copia del de alg2, con la solución de cada reto por teclado).
   - `npx vitest run` de ese test y de `university-test-math`, `src/tests/unit/university`, `src/tests/unit/tutor` y `notebook-ejercicios-hand-math`.
   - `eslint` de lo tocado y `tsc --noEmit`.
   - Revisión visual de cada hoja en `/universidad/algebra-lineal/tema-<N>/<slug>`, más `/ejercicios` y `/test`.

**Errores ya vistos que conviene evitar:**
- Los ids de las dudas de ejercicio llevan el prefijo `ualg<N>-`: `alg3-*` choca con las dudas de 3.º ESO.
- En la prosa del test tampoco caben `·` ni `…`; en el `tex`, mejor sin `\vdots`.
- En la prosa del test (`say`, dudas, resultados, `optionWhy`) solo caben letras de Caveat y `ΦφδεημλωΔσπαθΩ√≈≤≥→⇒′₀₁₂₃₄₅₆₇₈₉²³`. Quedan fuera ±, ≠, ×, ⁻¹, ↓, ∈ y ℝ: hay que escribirlos con palabras o dentro de `$…$`.
- No se escriben «Re» ni «Im» en la prosa; se pone «parte real».
- En el `tex` de las dudas y de los ejercicios no hay trazo manuscrito para β, ∄ ni ↓. Para un parámetro, mejor `t`.
- Cada `say` de las dudas de ejercicio lleva un verbo en 1.ª persona del plural (…amos, …emos, …imos).
- Las preguntas de las dudas empiezan por «¿» y acaban en «?», con 2 a 5 pasos.
- El nivel de un ejercicio es `basico`, `medio` o `reto`.
- En las figuras, conviene comprobar que los rótulos no pisan curvas ni rectas y que las asas empiezan dentro de la vista.
