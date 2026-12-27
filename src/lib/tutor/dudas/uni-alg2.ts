import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Álgebra Lineal: dudas de alumno de cada ejercicio del cuaderno `alg2-ejercicios` (Tema 2, Sistemas
 * de ecuaciones lineales y matrices; `ejercicios/uni-alg/SistemasEjercicios.tsx`, con los de examen detrás). Una duda
 * por paso, en orden: la primera va al paso 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Álgebra Lineal";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `alg2-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, doubts: Doubt[]): ExerciseDoubts => ({
  id: `alg2-${slug}`,
  setId: "alg2-ejercicios",
  index,
  course: COURSE,
  sections: doubts.map((doubt, k) => ({ at: k + 1, doubts: [doubt] })),
});

export const DUDAS_UNI_ALG2: ExerciseDoubts[] = [
  // ── Propios ────────────────────────────────────────────────────────────
  ejercicio(0, "dos-productos", [
    duda("dp-casilla", "¿Cómo sale el 2 de la primera casilla?", [
      paso("Tomamos la fila 1 de A y la columna 1 de B.", r`(1\ \ 2),\ \begin{pmatrix} 0 \\ 1 \end{pmatrix}`),
      paso("Multiplicamos pareja a pareja y sumamos.", r`1 \cdot 0 + 2 \cdot 1 = 2`),
    ], "Cada casilla es una fila por una columna."),
    duda("dp-orden", "¿Por qué BA sale distinta?", [
      paso("Notamos que ahora las filas son las de B.", r`(0\ \ 1) \cdot \begin{pmatrix} 1 \\ 3 \end{pmatrix} = 3`),
      paso("Comprobamos que B a la izquierda cambia las filas de A.", r`BA = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}`),
    ], "El producto de matrices no es conmutativo."),
  ]),
  ejercicio(1, "conmutan", [
    duda("cm-incognitas", "¿Por qué cuatro incógnitas?", [
      paso("Contamos las casillas de una matriz 2 × 2.", r`x,\ y,\ z,\ t`),
      paso("Buscamos las que cumplen la igualdad: cada casilla es una incógnita.", r`AX = XA`),
    ], "La igualdad de matrices dará cuatro ecuaciones."),
    duda("cm-productos", "¿Cómo sale la casilla (1; 1) de AX?", [
      paso("Multiplicamos la fila 1 de A por la columna 1 de X.", r`(-1\ \ 2) \cdot \begin{pmatrix} x \\ z \end{pmatrix}`),
      paso("Sumamos los productos.", r`-x + 2z`),
    ], "Las demás casillas se hacen igual."),
    duda("cm-igualar", "¿Por qué solo quedan dos ecuaciones?", [
      paso("Igualamos la casilla (2; 1): 2x = −z + 2t.", r`2t = 2x + z`),
      paso("Comparamos con la casilla (1; 2) una vez sabemos que z = y.", r`2t = 2x + y`),
    ], "Dicen lo mismo: dos de las cuatro ecuaciones sobran."),
    duda("cm-despejar", "¿Cómo despejamos t?", [
      paso("Partimos de la segunda ecuación.", r`-y + 2t = 2x`),
      paso("Pasamos y al otro lado y dividimos entre 2.", r`t = x + \frac{y}{2}`),
    ], "Quedan dos parámetros libres, x e y."),
  ]),
  ejercicio(2, "alineadas", [
    duda("al-det", "¿Por qué el determinante dice si están alineadas?", [
      paso("Recordamos que el determinante 2 × 2 es el área del paralelogramo de las columnas.", r`|\det| = \text{área}`),
      paso("Concluimos que si están alineadas, el paralelogramo se aplasta.", r`\det = 0`),
    ], "Alineadas es lo mismo que proporcionales."),
    duda("al-ecuacion", "¿Cómo sale k = (−1 ± 5)/2?", [
      paso("Calculamos el discriminante.", r`1 + 24 = 25`),
      paso("Aplicamos la fórmula de segundo grado.", r`k = \frac{-1 \pm \sqrt{25}}{2}`),
    ], "Salen k = 2 y k = −3."),
  ]),
  ejercicio(3, "sarrus", [
    duda("sa-mas", "¿Cuáles son los tres productos con signo más?", [
      paso("Tomamos la diagonal principal.", r`2 \cdot 3 \cdot 2`),
      paso("Añadimos los dos triángulos paralelos a ella.", r`a_{12}a_{23}a_{31},\ a_{13}a_{21}a_{32}`),
    ], "Aquí los dos triángulos dan 0."),
    duda("sa-menos", "¿Cuáles van con signo menos?", [
      paso("Tomamos la otra diagonal.", r`a_{13}a_{22}a_{31} = 0`),
      paso("Añadimos sus dos triángulos.", r`a_{11}a_{23}a_{32} = 2,\ a_{12}a_{21}a_{33} = 2`),
    ], "Suman 4."),
    duda("sa-restar", "¿Se resta o se suma el 4?", [
      paso("Recordamos que ese bloque lleva signo menos.", r`(+) - (-)`),
      paso("Restamos.", r`12 - 4 = 8`),
    ], "El determinante es 8."),
  ]),
  ejercicio(4, "adjuntos-4", [
    duda("a4-fila", "¿Por qué desarrollamos por la segunda fila?", [
      paso("Contamos los ceros de cada fila.", r`(0\ \ 1\ \ 0\ \ 0)`),
      paso("Elegimos la que tiene tres ceros: solo queda un término.", r`a_{22}A_{22}`),
    ], "Cada cero ahorra un determinante 3 × 3."),
    duda("a4-tachar", "¿Cómo sale el menor?", [
      paso("Tachamos la fila 2.", r`(0\ \ 1\ \ 0\ \ 0)`),
      paso("Tachamos la columna 2 y juntamos lo que queda.", r`\begin{vmatrix} 2 & 1 & 3 \\ 1 & 2 & 1 \\ 0 & 1 & 1 \end{vmatrix}`),
    ], "El signo es + porque 2 + 2 es par."),
    duda("a4-menor", "¿Cómo se calcula el menor?", [
      paso("Desarrollamos por la primera fila, con los signos + − +.", r`2\,|\cdot| - 1\,|\cdot| + 3\,|\cdot|`),
      paso("Calculamos cada determinante 2 × 2.", r`2 \cdot 1 - 1 \cdot 1 + 3 \cdot 1`),
    ], "Sale 4."),
  ]),
  ejercicio(5, "propiedades", [
    duda("pr-2A", "¿Por qué 2³ y no 2?", [
      paso("Notamos que 2A multiplica por 2 las tres filas.", r`F_1,\ F_2,\ F_3 \to 2F_1,\ 2F_2,\ 2F_3`),
      paso("Recordamos que cada fila multiplicada saca un factor 2.", r`2 \cdot 2 \cdot 2 = 8`),
    ], "det(2A) = 8·3 = 24."),
    duda("pr-inversa", "¿Por qué el determinante de la inversa es 1/3?", [
      paso("Usamos que A por su inversa es I.", r`\det A \cdot \det A^{-1} = \det I = 1`),
      paso("Despejamos.", r`\det A^{-1} = \frac{1}{3}`),
    ], "Por eso una matriz con determinante 0 no tiene inversa."),
    duda("pr-producto", "¿Por qué el de la traspuesta es 3?", [
      paso("Recordamos que trasponer no cambia el determinante.", r`\det A^t = \det A`),
      paso("Multiplicamos los dos determinantes.", r`3 \cdot 3 = 9`),
    ], "det(AᵗA) = 9."),
  ]),
  ejercicio(6, "rango-a", [
    duda("ra-ceros", "¿Por qué restamos F₁ a las otras dos?", [
      paso("Miramos la primera columna: todas empiezan por 1.", r`a_{21} = a_{31} = 1`),
      paso("Restamos F₁ para dejar ceros debajo del pivote.", r`F_2 - F_1,\ F_3 - F_1`),
    ], "Queda escalonada a la primera."),
    duda("ra-pivotes", "¿Cuántos pivotes hay si a no es 1?", [
      paso("Miramos la diagonal: 1, a − 1 y a − 1.", r`a - 1 \ne 0`),
      paso("Contamos los que no se anulan.", r`3`),
    ], "Rango 3."),
    duda("ra-uno", "¿Qué pasa si a = 1?", [
      paso("Sustituimos: las dos filas de abajo se anulan.", r`(0\ \ 0\ \ 0)`),
      paso("Contamos pivotes: solo el de la primera fila.", r`1`),
    ], "Con a = 1 las tres filas son iguales: rango 1."),
  ]),
  ejercicio(7, "gauss-3x3", [
    duda("g3-ceros", "¿Cómo sale (0 1 −2 | −4)?", [
      paso("Restamos la primera fila a la tercera, término a término.", r`(1 - 1;\ 2 - 1;\ -1 - 1 \mid 2 - 6)`),
      paso("Simplificamos.", r`(0\ \ 1\ \ {-2} \mid -4)`),
    ], "En la ampliada también se opera la última columna."),
    duda("g3-pivote", "¿Por qué 2F₃ + F₂?", [
      paso("Buscamos un cero bajo el −2 de la segunda fila.", r`2 \cdot 1 + (-2) = 0`),
      paso("Aplicamos la operación a toda la fila.", r`(0\ \ 0\ \ {-5} \mid -15)`),
    ], "Quedan tres pivotes: compatible determinado."),
    duda("g3-despejar", "¿Cómo despejamos y?", [
      paso("Sustituimos z = 3 en la segunda fila.", r`-2y - 3 = -7`),
      paso("Despejamos.", r`-2y = -4 \Rightarrow y = 2`),
    ], "Luego x = 6 − 2 − 3 = 1."),
  ]),
  ejercicio(8, "dos-rectas-a", [
    duda("dr-det", "¿Por qué usamos el determinante?", [
      paso("Notamos que la matriz de coeficientes es cuadrada.", r`2 \times 2`),
      paso("Recordamos que si su determinante no es 0, el rango es 2 en A y en A*.", r`\det A \ne 0 \Rightarrow \text{SCD}`),
    ], "Así solo hay que estudiar los valores que lo anulan."),
    duda("dr-scd", "¿Por qué con a ≠ ±1 se cortan?", [
      paso("Calculamos dónde se anula el determinante.", r`a^2 - 1 = 0 \iff a = \pm 1`),
      paso("Concluimos que para el resto las rectas no son paralelas.", r`\operatorname{rg} A = 2`),
    ], "Tienen un único punto común."),
    duda("dr-uno", "¿Por qué con a = 1 es indeterminado?", [
      paso("Sustituimos a = 1 en las dos ecuaciones.", r`x + y = 1,\ x + y = 1`),
      paso("Contamos rangos: una ecuación sobra.", r`\operatorname{rg} A = \operatorname{rg} A^* = 1 < 2`),
    ], "Hay infinitas soluciones, toda la recta."),
    duda("dr-menos-uno", "¿Por qué con a = −1 es incompatible?", [
      paso("Sumamos las dos ecuaciones.", r`(-x + y) + (x - y) = 1 + 1`),
      paso("Simplificamos: sale algo imposible.", r`0 = 2`),
    ], "Son rectas paralelas distintas."),
  ]),
  ejercicio(9, "inversa-2x2", [
    duda("i2-det", "¿Para qué calculamos antes el determinante?", [
      paso("Recordamos que si es 0, no hay inversa.", r`\det A = 0:\ \text{sin inversa}`),
      paso("Calculamos: sale 1.", r`2 \cdot 3 - 1 \cdot 5 = 1`),
    ], "Además, hay que dividir entre él."),
    duda("i2-regla", "¿Cómo compruebo la inversa?", [
      paso("Multiplicamos A por el resultado.", r`\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}`),
      paso("Calculamos dos casillas.", r`6 - 5 = 1,\quad -2 + 2 = 0`),
    ], "Sale la identidad."),
  ]),
  ejercicio(10, "gauss-jordan", [
    duda("gj-identidad", "¿Por qué ponemos la identidad al lado?", [
      paso("Recordamos que cada operación de fila es multiplicar por una matriz.", r`E_k \cdots E_1 A = I`),
      paso("Aplicamos las mismas operaciones a I: lo que queda es ese producto.", r`E_k \cdots E_1 I = A^{-1}`),
    ], "Por eso al final a la derecha está la inversa."),
    duda("gj-abajo", "¿Por qué F₃ − F₁?", [
      paso("Buscamos un cero bajo el primer pivote, en la fila 3.", r`a_{31} = 1`),
      paso("Restamos la fila 1 entera, también la parte de la derecha.", r`(1 - 1;\ 0;\ 2 - 1 \mid 0 - 1;\ 0;\ 1)`),
    ], "La fila 2 ya era (0 1 0 | 0 1 0)."),
    duda("gj-arriba", "¿Por qué F₁ − F₃?", [
      paso("Buscamos un cero encima del tercer pivote, en la fila 1.", r`a_{13} = 1`),
      paso("Restamos la nueva fila 3.", r`(1\ \ 0\ \ 1 \mid 1\ \ 0\ \ 0) - (0\ \ 0\ \ 1 \mid -1\ \ 0\ \ 1)`),
    ], "Queda (1 0 0 | 2 0 −1)."),
  ]),

  // ── Examen y hoja ──────────────────────────────────────────────────────
  ejercicio(11, "rango-4x4", [
    duda("r4-ceros", "¿Por qué F₃ + F₁?", [
      paso("Miramos el primer número de la fila 3.", r`a_{31} = -1`),
      paso("Sumamos F₁ para anularlo.", r`-1 + 1 = 0`),
    ], "Con F₄ pasa lo mismo."),
    duda("r4-proporcional", "¿Cómo vemos que F₃ es −2 veces F₂?", [
      paso("Comparamos las dos filas número a número.", r`(0\ \ 14\ \ 2\ \ {-2}),\ (0\ \ {-7}\ \ {-1}\ \ 1)`),
      paso("Multiplicamos F₂ por −2.", r`-2 \cdot (0\ \ {-7}\ \ {-1}\ \ 1) = (0\ \ 14\ \ 2\ \ {-2})`),
    ], "Una fila proporcional a otra no aporta rango."),
    duda("r4-siete", "¿Por qué 7F₄ + 4F₂ y no F₄ + 4/7 F₂?", [
      paso("Evitamos fracciones multiplicando F₄ por 7.", r`7 \cdot 4 + 4 \cdot (-7) = 0`),
      paso("Comprobamos que multiplicar una fila por 7 no cambia el rango.", r`7 \ne 0`),
    ], "Queda (0 0 10 25)."),
    duda("r4-contar", "¿Por qué el rango es 3 y no 4?", [
      paso("Contamos las filas no nulas de la escalonada.", r`F_1,\ F_2,\ F_4`),
      paso("Recordamos que la fila 3 se anuló.", r`F_3 = 0`),
    ], "Tres pivotes: rango 3."),
  ]),
  ejercicio(12, "cuadrado-25", [
    duda("c25-diagonal", "¿Por qué la casilla (1; 1) es la fila por sí misma?", [
      paso("Notamos que A es simétrica: su columna 1 es su fila 1.", r`A = A^t`),
      paso("Multiplicamos la fila por sí misma.", r`(-2)^2 + 4^2 + 2^2 + 1^2 = 25`),
    ], "Pasa igual con las demás filas: todas suman 25."),
    duda("c25-cero", "¿Cómo sale el 0 de la casilla (1; 2)?", [
      paso("Multiplicamos la fila 1 por la columna 2 pareja a pareja.", r`(-2)(4) + 4 \cdot 2 + 2 \cdot 1 + 1 \cdot (-2)`),
      paso("Sumamos.", r`-8 + 8 + 2 - 2 = 0`),
    ], "Las filas distintas se anulan entre sí."),
    duda("c25-todas", "¿Hay que calcular las 16 casillas?", [
      paso("Usamos la simetría: la casilla (i; j) es la fila i por la fila j.", r`(A^2)_{ij} = F_i \cdot F_j`),
      paso("Comprobamos unas pocas parejas; las demás siguen el mismo patrón.", r`F_1 \cdot F_3 = -4 + 4 - 4 + 4 = 0`),
    ], "En un examen basta con indicar el cálculo y dar el resultado."),
    duda("c25-inversa", "¿Por qué A/25 es la inversa?", [
      paso("Dividimos A² = 25I entre 25.", r`A \cdot \frac{1}{25}A = I`),
      paso("Recordamos que la inversa es la matriz que da I al multiplicar.", r`A A^{-1} = I`),
    ], "No hace falta hacer Gauss-Jordan."),
  ]),
  ejercicio(13, "anadir-ecuacion", [
    duda("ae-suma", "¿Por qué sumamos las dos ecuaciones?", [
      paso("Buscamos una ecuación que sea combinación de las otras.", r`E_1 + E_2`),
      paso("Sumamos las partes izquierdas: la y se va.", r`-3y + 3y = 0`),
    ], "Esa parte izquierda no sube el rango de A."),
    duda("ae-incompatible", "¿Por qué con 6 es incompatible?", [
      paso("Notamos que la parte izquierda es la suma, pero la derecha no: 1 + 3 = 4.", r`6 \ne 4`),
      paso("Comparamos rangos.", r`\operatorname{rg} A = 2,\ \operatorname{rg} A^* = 3`),
    ], "Pide a la vez que la suma valga 4 y 6."),
    duda("ae-indeterminado", "¿Por qué con 4 queda indeterminado?", [
      paso("Comprobamos que la ecuación es la suma completa de las otras dos.", r`E_3 = E_1 + E_2`),
      paso("Contamos: rango 2 y tres incógnitas.", r`2 < 3`),
    ], "Hay un parámetro libre."),
    duda("ae-determinado", "¿Por qué 3z = 1 lo hace determinado?", [
      paso("Escribimos el determinante de los coeficientes y desarrollamos por la última fila.", r`3 \cdot \begin{vmatrix} 2 & -3 \\ 4 & 3 \end{vmatrix}`),
      paso("Calculamos.", r`3 \cdot (6 + 12) = 54`),
    ], "No se anula: rango 3 = n."),
  ]),
  ejercicio(14, "fraccionarias", [
    duda("fr-orden", "¿Por qué empezamos por la tercera ecuación?", [
      paso("Buscamos un pivote que divida a los demás de su columna.", r`2 \mid 4,\ 2 \mid 6`),
      paso("Así operamos solo con números enteros.", r`F_2 - 2F_1,\ F_3 - 3F_1`),
    ], "Cambiar el orden de las ecuaciones no cambia las soluciones."),
    duda("fr-primera", "¿Cómo sale (0 7 15 | −10)?", [
      paso("Restamos el doble de la primera a la segunda.", r`(4 - 4;\ -3 + 10;\ 3 + 12 \mid 0 - 10)`),
      paso("Simplificamos.", r`(0\ \ 7\ \ 15 \mid -10)`),
    ], "La tercera se hace igual con el triple."),
    duda("fr-segunda", "¿Por qué 7F₃ − 16F₂?", [
      paso("Buscamos un cero bajo el 7 sin fracciones.", r`7 \cdot 16 - 16 \cdot 7 = 0`),
      paso("Operamos el resto de la fila.", r`7 \cdot 9 - 16 \cdot 15 = -177,\quad 7 \cdot (-6) - 16 \cdot (-10) = 118`),
    ], "Queda −177z = 118."),
    duda("fr-simplificar", "¿Cómo se simplifica 118/177?", [
      paso("Buscamos un divisor común: los dos son múltiplos de 59.", r`118 = 2 \cdot 59,\ 177 = 3 \cdot 59`),
      paso("Dividimos.", r`\frac{118}{177} = \frac{2}{3}`),
    ], "z = −2/3."),
    duda("fr-x", "¿Cómo sale x?", [
      paso("Sustituimos y = 0 y z = −2/3 en la primera ecuación.", r`2x - 5 \cdot 0 - 6 \cdot \left(-\tfrac{2}{3}\right) = 5`),
      paso("Despejamos.", r`2x + 4 = 5 \Rightarrow x = \tfrac{1}{2}`),
    ], "Conviene comprobarlo en otra ecuación."),
  ]),
  ejercicio(15, "homogeneo-alfa", [
    duda("ha-det", "¿Cómo se factoriza el determinante?", [
      paso("Desarrollamos por la primera fila y agrupamos.", r`(\alpha + 3)^2(\alpha - 2) - (\alpha - 2)`),
      paso("Sacamos α − 2 factor común.", r`(\alpha - 2)\bigl((\alpha + 3)^2 - 1\bigr) = (\alpha - 2)(\alpha + 2)(\alpha + 4)`),
    ], "Los valores especiales son 2, −2 y −4."),
    duda("ha-nula", "¿Por qué solo la nula si el determinante no es 0?", [
      paso("Recordamos que un homogéneo siempre tiene la solución nula.", r`X = 0`),
      paso("Notamos que con determinante no nulo el sistema es determinado.", r`\operatorname{rg} A = 3 = n`),
    ], "La única solución es la nula."),
    duda("ha-menos2", "¿Cómo salen las soluciones para α = −2?", [
      paso("Escalonamos: F₂ − 5F₁ deja (0 0 −4).", r`-4z = 0 \Rightarrow z = 0`),
      paso("Sustituimos en la primera fila.", r`x - y = 0 \Rightarrow x = y = t`),
    ], "(t; t; 0)."),
    duda("ha-dos", "¿Por qué con α = 2 sale x = 0?", [
      paso("Escalonamos: queda 4y − 4z = 0.", r`y = z = t`),
      paso("Sustituimos en x − y + z = 0.", r`x = y - z = 0`),
    ], "(0; t; t)."),
    duda("ha-menos4", "¿Cómo se resuelve α = −4?", [
      paso("Usamos la tercera ecuación: 6x − 6y = 0.", r`x = y`),
      paso("Sustituimos en la primera: −x − y + z = 0.", r`z = 2x`),
    ], "(t; t; 2t), que es lo mismo que (t/2; t/2; t)."),
  ]),
  ejercicio(16, "cuatro-ecuaciones", [
    duda("ce-restar", "¿Por qué restar la primera ecuación?", [
      paso("Restamos la primera a la segunda: y y z se van.", r`(ax + y + z) - (x + y + z) = 1 - 4`),
      paso("Agrupamos.", r`(a - 1)x = -3`),
    ], "Con las otras dos pasa igual."),
    duda("ce-uno", "¿Por qué con a = 1 es incompatible?", [
      paso("Sustituimos a = 1.", r`0 \cdot x = -3`),
      paso("Concluimos que ningún x lo cumple.", r`0 = -3`),
    ], "Hay una ecuación imposible."),
    duda("ce-despejar", "¿Podemos dividir entre a − 1?", [
      paso("Comprobamos que ya hemos separado el caso a = 1.", r`a \ne 1`),
      paso("Dividimos.", r`x = \frac{-3}{a - 1}`),
    ], "Nunca se divide por algo que pueda ser 0 sin separarlo antes."),
    duda("ce-primera", "¿Por qué sustituimos en la primera?", [
      paso("Notamos que las tres ecuaciones restadas ya se cumplen; falta la primera.", r`x + y + z = 4`),
      paso("Sustituimos y despejamos a.", r`\frac{-6}{a - 1} = 4 \Rightarrow a - 1 = -\frac{3}{2}`),
    ], "Solo con a = −1/2 se cumplen las cuatro."),
    duda("ce-solucion", "¿Cómo sale x = 2?", [
      paso("Sustituimos a − 1 = −3/2.", r`x = \frac{-3}{-3/2}`),
      paso("Dividimos.", r`x = 2,\ y = \frac{4}{3},\ z = \frac{2}{3}`),
    ], "Comprobación: 2 + 4/3 + 2/3 = 4."),
  ]),
  ejercicio(17, "discutir-resolver", [
    duda("dz-det", "¿Cómo sale 8 − 2a²?", [
      paso("Aplicamos Sarrus: los productos con signo más.", r`a + 4 - a^2`),
      paso("Restamos los de la otra diagonal.", r`a^2 - 4 + a`),
    ], "(a + 4 − a²) − (a² − 4 + a) = 8 − 2a²."),
    duda("dz-scd", "¿Por qué con a ≠ ±2 es determinado?", [
      paso("Calculamos dónde se anula el determinante.", r`8 - 2a^2 = 0 \iff a = \pm 2`),
      paso("Concluimos que para el resto el rango es 3 en A y en A*.", r`\operatorname{rg} A = 3 = n`),
    ], "Compatible determinado."),
    duda("dz-especiales", "¿Por qué con a = ±2 es indeterminado y no incompatible?", [
      paso("Sustituimos a = 2: la segunda ecuación es el doble de la primera, con su término independiente 0.", r`(2\ \ 2\ \ {-4} \mid 0) = 2\,(1\ \ 1\ \ {-2} \mid 0)`),
      paso("Contamos rangos.", r`\operatorname{rg} A = \operatorname{rg} A^* = 2 < 3`),
    ], "Con a = −2 pasa lo mismo."),
    duda("dz-parametro", "¿Por qué tomamos z = 2t?", [
      paso("Despejamos x e y en función de z.", r`y = -1 - \frac{3z}{2},\ x = 1 - \frac{z}{2}`),
      paso("Elegimos z = 2t para quitar las fracciones.", r`x = 1 - t,\ y = -1 - 3t`),
    ], "Cualquier parámetro vale; este deja la solución más limpia."),
    duda("dz-homogeneo", "¿Cuándo es homogéneo?", [
      paso("Miramos los términos independientes: 0, 0 y a.", r`B = (0;\,0;\,a)`),
      paso("Imponemos que todos sean 0.", r`a = 0`),
    ], "Con a = 0 el determinante es 8: solo la solución nula."),
  ]),
  ejercicio(18, "dos-parametros", [
    duda("dp2-escalonar", "¿Hay que repetir la escalonada?", [
      paso("Recordamos que ya escalonamos M al calcular su rango.", r`F_2 - F_1,\ F_3 - 3F_1,\ F_4 - 2F_1`),
      paso("Usamos la misma escalonada para la ampliada.", r`(A \mid B) = M`),
    ], "La última columna es la de términos independientes."),
    duda("dp2-scd", "¿Por qué rg A = 3 si a ≠ 0, 1?", [
      paso("Miramos los pivotes de las tres primeras columnas.", r`1,\ -a,\ 1 - a`),
      paso("Comprobamos que no se anulan.", r`a \ne 0,\ a \ne 1`),
    ], "Rango 3 = número de incógnitas: SCD."),
    duda("dp2-cero", "¿Por qué con a = 0 es indeterminado?", [
      paso("Sustituimos: la segunda fila se anula entera.", r`(0\ \ 0\ \ 0 \mid 0)`),
      paso("Contamos pivotes en A y en A*.", r`\operatorname{rg} A = \operatorname{rg} A^* = 2 < 3`),
    ], "Un parámetro libre."),
    duda("dp2-uno", "¿Qué decide b cuando a = 1?", [
      paso("Sustituimos a = 1 en la tercera fila.", r`(0\ \ 0\ \ 0 \mid b - 2)`),
      paso("Separamos según b − 2 sea 0 o no.", r`b \ne 2:\ 0 = b - 2\ \text{imposible}`),
    ], "b ≠ 2: incompatible; b = 2: indeterminado."),
    duda("dp2-homogeneo", "¿Por qué el homogéneo nunca tiene solo la nula?", [
      paso("Contamos incógnitas: M tiene 4 columnas.", r`n = 4`),
      paso("Recordamos que el rango de M es como mucho 3.", r`\operatorname{rg} M \le 3 < 4`),
    ], "Siempre queda al menos un parámetro libre."),
  ]),
  ejercicio(19, "cuadrado-incompatible", [
    duda("ci-suponer", "¿Por qué suponemos lo contrario?", [
      paso("Buscamos ver que el determinante no puede ser distinto de 0.", r`\det A \ne 0`),
      paso("Suponemos que lo es y buscamos una contradicción.", r`\operatorname{rg} A = n`),
    ], "Es una demostración por reducción al absurdo."),
    duda("ci-ampliada", "¿Por qué el rango de A* no pasa de n?", [
      paso("Contamos las filas de la ampliada: tantas como ecuaciones.", r`n`),
      paso("Recordamos que el rango no supera el número de filas.", r`\operatorname{rg} A^* \le n`),
    ], "Y no baja de rg A = n."),
    duda("ci-rouche", "¿Dónde está la contradicción?", [
      paso("Aplicamos Rouché: rangos iguales e iguales a n.", r`\text{SCD}`),
      paso("Comparamos con el enunciado, que dice incompatible.", r`\text{SI}`),
    ], "Por tanto el determinante tiene que ser 0: es cierto."),
  ]),
];
