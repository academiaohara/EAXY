# Cálculo (1.º) — temario y decisiones

Fuente: `Desktop/Ingeniería/Cálculo/` (local, fuera de git): teoría en PDF de los cuatro temas, hojas de
problemas y parciales (todos del primer parcial: Temas 1 y 2, con test de 5 preguntas y problemas).

## Decisiones (19-12-2026)

- **Genérico:** sin universidad, grupos ni fechas. Ejercicios y test propios, del tipo de los de las hojas y los
  parciales.
- **Ejercicios reales (20-12-2026):** también entran los problemas de las hojas y de los parciales, aunque sean
  idénticos, y las preguntas de test de los parciales. Nunca se dice de qué universidad son (que nadie piense que
  no le sirve): en `source` solo «Examen parcial» o «Hoja de problemas; n». Los PDF de teoría no traen ejercicios. Hechos los cuatro
  temas: cada `*Ejercicios.tsx` junta los propios y los de su `*Examen.tsx`, con sus dudas en `uni-calN-examen.ts`.
- **Examen:** `theoryExam: "test"` → test por tema y simulacro, además de los ejercicios resueltos.
- **Dibujos:** estilo Máquinas Eléctricas (SVG técnico hecho en código, sin PNG).
- **Tema a tema**: los cuatro temas hechos con el mismo patrón.

## Temas

1. **Funciones de una variable** (hecho): números reales, entornos e inducción; funciones e inversa; elementales
   (exp, ln, trigonométricas, arcos, hiperbólicas); límite ε–δ; infinitésimos; continuidad (Bolzano,
   Weierstrass); derivada; reglas (cadena, inversa); valor medio, Rolle y L'Hôpital; Taylor y resto de Lagrange;
   extremos y optimización; representación (convexidad, inflexión, asíntotas).
2. **La integral** (hecho): primitivas; cambio de variable; partes y trigonométricas; racionales; Riemann
   (particiones, sumas, integrables); propiedades y valor promedio; teorema fundamental y Barrow; impropias de
   primera y de segunda especie, Gamma y Beta; áreas; volúmenes de revolución (discos y tubos).
3. **Sucesiones y series** (hecho): sucesiones y límite con ε; monótonas, acotadas y recurrentes; cálculo de
   límites (número e, infinitésimos, Stolz); series, geométricas y telescópicas; términos positivos (integral,
   armónica generalizada, comparación); cociente y raíz; convergencia absoluta y Leibniz; series de potencias
   (radio, intervalo y extremos); series de Taylor y desarrollos a partir de la geométrica. Es del segundo parcial.
4. **Funciones de varias variables** (hecho): dominio, gráfica y curvas de nivel; límites dobles (rectas y polares) y
   continuidad; derivadas parciales; diferenciabilidad y plano tangente; gradiente y derivada direccional; derivadas
   segundas y Schwarz; regla de la cadena y derivada implícita; extremos relativos (hessiano); extremos absolutos en
   compactos; extremos condicionados (Lagrange). Usa la estructura nueva «superficies y curvas de nivel».

## En la plataforma

- Catálogo: `src/content/university/catalog.ts` (`calculo`), icono `CalculoIcon` en `components/layout/subject-icons.tsx`.
- Lecciones: `src/components/lesson/notebook/uni-calc/`. Tema 1: `L01Numeros` … `L12Representacion` (claves
  `cal1-01`…`cal1-12`), retos en `tema1.ts`, dudas en `tema1-dudas.ts`. Tema 2: `N01Primitivas` … `N11Volumenes`
  (claves `cal2-01`…`cal2-11`), retos en `tema2.ts`, dudas en `tema2-dudas.ts`; `N03Partes` no tiene reto (partes no
  se presta a manipular). Paleta y piezas en `uni-calc/dibujo.tsx` (`LEVEL`, `LEVEL_2`). Los sólidos de revolución
  se dibujan en `N11Volumenes` (perfil con degradado y elipses de los discos). Tema 3: `S01Sucesiones` …
  `S09Taylor` (claves `cal3-01`…`cal3-09`), retos en `tema3.ts`, dudas en `tema3-dudas.ts` (`LEVEL_3`). Tema 4:
  `V01Funciones` … `V10Lagrange` (claves `cal4-01`…`cal4-10`), retos en `tema4.ts`, dudas en `tema4-dudas.ts`
  (`LEVEL_4`); `V06Segundas` no tiene reto.
- **Graficador** (estructura nueva): `uni-calc/grafica.tsx`. `Grafica` dibuja ejes, cuadrícula y recorte en el marco
  480 × 320 a partir de una `vista` (x e y mínimos y máximos); dentro, `Curva` (corta en asíntotas y saltos),
  `Recta`, `Vertical`, `Horizontal`, `Segmento`, `Punto` (hueco o lleno), `Rotulo`, `BandaX`/`BandaY` (entornos),
  `AreaEntre`, `Rectangulos` (sumas de Riemann, para el Tema 2), `Terminos` (puntos de una sucesión, para el
  Tema 3) y las asas `ArrastreX` (punto que recorre la curva)
  y `ArrastreY` (asa vertical). Se maneja con ratón y teclado (flechas).
- **Superficies y curvas de nivel** (estructura nueva, Tema 4): `uni-calc/superficie.tsx`. `proyeccion` pasa de
  (x, y, z) al marco con una vista axonométrica (azimut y elevación); `Escena3D` dibuja suelo con cuadrícula y ejes
  (encima de la superficie para que no se tapen); `Superficie` pinta la gráfica por caras sombreadas ordenadas de
  atrás adelante (malla rectangular o `polar` para dominios circulares); `Linea3D`, `Punto3D` (con caída al suelo),
  `Rotulo3D`, `Plano3D` (plano tangente), `Flecha3D`, `Nivel3D` (curva de nivel a su altura o en el suelo) y
  `ArrastreZ` (asa vertical en 3D). En 2D, sobre `Grafica`: `Niveles` (curvas de nivel por *marching squares*),
  `Region` (dominio sombreado) y `Flecha` (gradiente).
- Ejercicios: `notebook/ejercicios/uni-calc/FuncionesEjercicios.tsx` (17 propios + 37 de examen y hoja en
  `FuncionesExamen.tsx`, dudas en `uni-cal1-examen.ts`, desde el índice 17) e `IntegralEjercicios.tsx` (20 propios + 28
  de examen y hoja en `IntegralExamen.tsx`, dudas en `uni-cal2-examen.ts`, desde el índice 20) y
  `SeriesEjercicios.tsx` (20 propios + 22 de la hoja, apartados agrupados, en `SeriesExamen.tsx`;
  dudas en `uni-cal3-examen.ts`) y `VariasVariablesEjercicios.tsx` (20 propios + 19 de la hoja en
  `VariasVariablesExamen.tsx`; dudas en `uni-cal4-examen.ts`), por tipo; dudas del tutor en
  `src/lib/tutor/dudas/uni-cal1.ts` … `uni-cal4.ts`; índice en
  `content/university/exercise-index.ts`.
- Test: `src/content/university/tests/calculo/` (`tema-1.ts`, `-dudas.ts`, `-opciones.ts`) agregado en
  `tests/calculo.ts`. 21 preguntas en el Tema 1, más 23 de parciales (`tema-1-examen*.ts`), y 19 en el Tema 2 (`tema-2*.ts`), más 2 de parciales (`tema-2-examen*.ts`), y 19 en el Tema 3
  (`tema-3*.ts`) y 20 en el Tema 4 (`tema-4*.ts`).
- Tests: `notebook-uni-cal1.test.tsx`, `notebook-uni-cal2.test.tsx`, `notebook-uni-cal3.test.tsx`, `notebook-uni-cal4.test.tsx`, más los generales de University, tutor y glifos manuscritos.

- Fórmulas en la pizarra: escribir las implicaciones como ` \Rightarrow `, sin `\ ` delante; la letra a mano parte
  la fórmula por la flecha y un `\ ` suelto al final de un trozo rompe KaTeX.
