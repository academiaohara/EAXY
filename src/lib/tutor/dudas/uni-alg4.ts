import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Álgebra Lineal: dudas de alumno de cada ejercicio del cuaderno `alg4-ejercicios` (Tema 4,
 * Aplicaciones lineales; `ejercicios/uni-alg/AplicacionesEjercicios.tsx`, con los de examen detrás). Una duda por paso,
 * en orden: la primera va al paso 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Álgebra Lineal";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `ualg4-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, doubts: Doubt[]): ExerciseDoubts => ({
  id: `alg4-${slug}`,
  setId: "alg4-ejercicios",
  index,
  course: COURSE,
  sections: doubts.map((doubt, k) => ({ at: k + 1, doubts: [doubt] })),
});

export const DUDAS_UNI_ALG4: ExerciseDoubts[] = [
  // ── Propios ────────────────────────────────────────────────────────────
  ejercicio(0, "son-lineales", [
    duda("sl-combinacion", "¿Por qué aplicamos T a una combinación?", [
      paso("Recordamos que una aplicación es lineal si respeta las combinaciones.", r`T(\lambda u + \mu v) = \lambda T(u) + \mu T(v)`),
      paso("Escribimos la combinación componente a componente.", r`\lambda u + \mu v = (\lambda x + \mu x',\ \lambda y + \mu y')`),
    ], "Así comprobamos las dos condiciones de una vez."),
    duda("sl-separar", "¿Cómo separamos lo de λ y lo de μ?", [
      paso("Quitamos paréntesis en la primera componente.", r`2\lambda x + 2\mu x' - \lambda y - \mu y'`),
      paso("Agrupamos los términos con λ y los términos con μ.", r`\lambda(2x - y) + \mu(2x' - y')`),
    ], "Con la segunda componente pasa lo mismo."),
    duda("sl-cero", "¿Por qué basta mirar S en el cero?", [
      paso("Recordamos que toda aplicación lineal lleva el nulo al nulo.", r`T(0) = 0`),
      paso("Calculamos S en el nulo y vemos que sale un 1.", r`S(0, 0) = (0, 1)`),
    ], "Ese 1 suelto rompe la linealidad: S no es lineal."),
  ]),
  ejercicio(1, "imagenes-base", [
    duda("ib-e2", "¿Por qué T(0, 1) ya es T(e₂)?", [
      paso("Escribimos e₂ en coordenadas.", r`e_2 = (0, 1)`),
      paso("Leemos su imagen en el enunciado.", r`T(0, 1) = (1, 1)`),
    ], "El segundo dato es directamente la imagen de e₂."),
    duda("ib-e1", "¿Cómo despejamos T(e₁)?", [
      paso("Escribimos e₁ con los vectores de los datos.", r`(1, 0) = (1, 2) - 2(0, 1)`),
      paso("Aplicamos T y usamos la linealidad.", r`T(e_1) = (3, 0) - 2(1, 1)`),
      paso("Restamos componente a componente.", r`(3 - 2,\ 0 - 2) = (1, -2)`),
    ], "La imagen de e₁ es (1, −2)."),
    duda("ib-formula", "¿Cómo sale la fórmula de T(x, y)?", [
      paso("Escribimos el vector con la base canónica.", r`(x, y) = x\,e_1 + y\,e_2`),
      paso("Sustituimos las imágenes y sumamos.", r`x(1, -2) + y(1, 1) = (x + y,\ -2x + y)`),
    ], "Comprobamos: T(1, 2) da (3, 0)."),
  ]),
  ejercicio(2, "derivada", [
    duda("de-derivar", "¿Por qué la derivada de 1 es 0?", [
      paso("Recordamos que la derivada de una constante es 0.", r`(1)' = 0`),
      paso("Derivamos los otros dos.", r`(x)' = 1,\quad (x^2)' = 2x`),
    ], "Son las imágenes de la base de salida."),
    duda("de-coordenadas", "¿Cómo pasamos 2x a coordenadas?", [
      paso("Escribimos 2x con la base 1, x.", r`2x = 0 \cdot 1 + 2 \cdot x`),
      paso("Tomamos los coeficientes en orden.", r`(0, 2)`),
    ], "Igual con 1, que da (1, 0)."),
    duda("de-tamano", "¿Por qué la matriz es 2 por 3?", [
      paso("Contamos los vectores de la base de salida: una columna por cada uno.", r`1,\ x,\ x^2`),
      paso("Contamos las coordenadas de llegada: una fila por cada una.", r`1,\ x`),
    ], "Tres columnas y dos filas."),
  ]),
  ejercicio(3, "base-no-canonica", [
    duda("bn-imagenes", "¿Por qué calculamos T en los vectores de B?", [
      paso("Recordamos que cada columna es la imagen de un vector de la base de salida.", r`T(u_j)`),
      paso("Sustituimos los dos vectores de B en la fórmula.", r`T(1,1) = (2, 0),\ T(1,0) = (1, 1)`),
    ], "Después hay que pasarlas a coordenadas en B."),
    duda("bn-primera", "¿Cómo sacamos las coordenadas de (2, 0) en B?", [
      paso("Planteamos la combinación de los vectores de B.", r`a(1, 1) + b(1, 0) = (a + b,\ a)`),
      paso("Igualamos: la segunda componente da a, y la primera, b.", r`a = 0,\ b = 2`),
    ], "Sus coordenadas son (0, 2)."),
    duda("bn-segunda", "¿Y las de (1, 1)?", [
      paso("Usamos la misma combinación genérica.", r`(a + b,\ a) = (1, 1)`),
      paso("Despejamos.", r`a = 1,\ b = 0`),
    ], "Es el primer vector de B: coordenadas (1, 0)."),
    duda("bn-columnas", "¿Por qué van en columnas y no en filas?", [
      paso("Recordamos que la matriz multiplica a las coordenadas en columna.", r`Y_B = M_B X_B`),
      paso("Ponemos X igual al primer vector de la base y sale la primera columna.", r`M_B (1, 0)^t = (0, 2)^t`),
    ], "Por eso cada imagen va en su columna."),
  ]),
  ejercicio(4, "componer", [
    duda("co-matrices", "¿Cómo sacamos las matrices de S y T?", [
      paso("Ponemos en filas los coeficientes de cada componente de S.", r`x + y \to (1, 1),\quad y \to (0, 1)`),
      paso("Hacemos lo mismo con T.", r`2x \to (2, 0),\quad x - y \to (1, -1)`),
    ], "Son las matrices en la base canónica."),
    duda("co-orden", "¿Por qué la de S va a la izquierda?", [
      paso("Escribimos la composición: primero actúa T.", r`(S \circ T)(v) = S(T(v))`),
      paso("Pasamos a matrices: la de T toca primero al vector.", r`M(S)\,\big(M(T)\,X\big)`),
    ], "La que actúa después queda a la izquierda."),
    duda("co-otro", "¿Por qué sale distinta al cambiar el orden?", [
      paso("Multiplicamos la primera fila de M(T) por las columnas de M(S).", r`(2, 0)(1, 0)^t = 2,\quad (2, 0)(1, 1)^t = 2`),
      paso("Comparamos con la primera fila de la otra composición.", r`(3, -1)`),
    ], "El producto de matrices no es conmutativo."),
  ]),
  ejercicio(5, "diagonaliza", [
    duda("dg-primera", "¿Cómo calculamos A(1, 1)?", [
      paso("Multiplicamos cada fila de A por (1, 1).", r`2 + 1 = 3,\quad 1 + 2 = 3`),
      paso("Reconocemos un múltiplo del vector.", r`(3, 3) = 3(1, 1)`),
    ], "En B sus coordenadas son (3, 0)."),
    duda("dg-segunda", "¿Y A(1, −1)?", [
      paso("Multiplicamos cada fila de A por (1, −1).", r`2 - 1 = 1,\quad 1 - 2 = -1`),
      paso("Vemos que es el mismo vector.", r`(1, -1) = 1(1, -1)`),
    ], "En B sus coordenadas son (0, 1)."),
    duda("dg-diagonal", "¿Por qué sale diagonal?", [
      paso("Escribimos cada imagen como múltiplo de su vector.", r`T(u_1) = 3u_1,\ T(u_2) = u_2`),
      paso("Pasamos a coordenadas en B y las ponemos en columnas.", r`(3, 0),\ (0, 1)`),
    ], "En esta base T solo estira: matriz diagonal."),
  ]),
  ejercicio(6, "nucleo-imagen-r3", [
    duda("ni-escalonar", "¿Qué operaciones hacemos para escalonar?", [
      paso("Restamos la primera fila a la tercera.", r`(1, 0, -1) - (1, 1, 0) = (0, -1, -1)`),
      paso("Sumamos la segunda a la nueva tercera.", r`(0, -1, -1) + (0, 1, 1) = (0, 0, 0)`),
    ], "Queda una fila nula: rango 2."),
    duda("ni-resolver", "¿Cómo resolvemos el sistema del núcleo?", [
      paso("Tomamos y como parámetro en la segunda ecuación.", r`z = -y`),
      paso("Despejamos x en la primera.", r`x = -y`),
      paso("Damos a y el valor −1 y sale un vector sencillo.", r`(1, -1, 1)`),
    ], "El núcleo es la recta que genera."),
    duda("ni-columnas", "¿Por qué sobra la segunda columna?", [
      paso("Sumamos la primera y la tercera columna.", r`(1, 0, 1) + (0, 1, -1) = (1, 1, 0)`),
      paso("Comparamos con la segunda.", r`(1, 1, 0)`),
    ], "Coinciden: la segunda no aporta nada."),
    duda("ni-implicita", "¿Cómo sale la implícita con el determinante?", [
      paso("Ponemos la base de la imagen y un vector genérico en columnas.", r`(1,0,1),\ (0,1,-1),\ (x,y,z)`),
      paso("Desarrollamos por la tercera columna.", r`x(0 - 1) - y(-1 - 0) + z(1 - 0)`),
      paso("Simplificamos e igualamos a cero.", r`-x + y + z = 0`),
    ], "Es lo mismo que x − y − z = 0."),
  ]),
  ejercicio(7, "dimensiones-r4-r3", [
    duda("dr-rango", "¿Por qué el rango es 2?", [
      paso("Escribimos las filas de la matriz.", r`(1,1,0,0),\ (0,0,1,1),\ (1,1,1,1)`),
      paso("Vemos que la tercera es la suma de las otras dos.", r`(1,1,0,0) + (0,0,1,1)`),
    ], "Solo dos filas son independientes."),
    duda("dr-nucleo", "¿Cómo sacamos la base del núcleo?", [
      paso("Igualamos las componentes a cero.", r`x + y = 0,\quad z + t = 0`),
      paso("Tomamos x y z como parámetros.", r`(x, -x, z, -z)`),
      paso("Separamos los parámetros.", r`x(1,-1,0,0) + z(0,0,1,-1)`),
    ], "Dos vectores libres: dimensión 2."),
    duda("dr-imagen", "¿Cómo vemos la implícita de la imagen?", [
      paso("Llamamos a las componentes de la imagen.", r`(a,\ b,\ a + b)`),
      paso("Leemos la relación: la tercera es la suma de las dos primeras.", r`z = x + y`),
    ], "Es la única implícita: 3 − 2 = 1."),
    duda("dr-tipo", "¿Por qué no es inyectiva ni suprayectiva?", [
      paso("Miramos el núcleo: tiene dimensión 2, no es solo el cero.", r`\dim \ker T = 2`),
      paso("Miramos la imagen: dimensión 2, menos que 3.", r`\dim \operatorname{Im} T = 2 < 3`),
    ], "Falla en las dos cosas."),
  ]),
  ejercicio(8, "biyectiva-parametro", [
    duda("bp-restar", "¿Por qué restamos la primera fila?", [
      paso("Buscamos ceros debajo del primer 1.", r`F_2 - F_1,\quad F_3 - F_1`),
      paso("Hacemos las cuentas.", r`(0, a - 1, 0),\quad (0, 0, a - 1)`),
    ], "Queda una matriz triangular."),
    duda("bp-det", "¿Por qué el determinante es el producto de la diagonal?", [
      paso("Recordamos que restar filas no cambia el determinante.", r`\det A = \det A'`),
      paso("En una triangular, multiplicamos la diagonal.", r`1 \cdot (a - 1) \cdot (a - 1)`),
    ], "Sale (a − 1) al cuadrado."),
    duda("bp-biyectiva", "¿Por qué determinante no nulo da biyectiva?", [
      paso("Notamos que el rango es 3, el máximo.", r`\operatorname{rg} A = 3`),
      paso("Contamos el núcleo y la imagen.", r`\dim \ker T = 0,\quad \dim \operatorname{Im} T = 3`),
    ], "Es inyectiva y suprayectiva a la vez."),
    duda("bp-a1", "¿Qué pasa con a = 1?", [
      paso("Sustituimos: todas las entradas valen 1.", r`A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}`),
      paso("Contamos filas independientes y aplicamos el teorema.", r`3 - 1 = 2`),
    ], "El núcleo es el plano x + y + z = 0."),
  ]),
  ejercicio(9, "antiimagen-vector", [
    duda("av-igualar", "¿Por qué igualamos a (1, 2)?", [
      paso("Recordamos que la antiimagen son los vectores que van a (1, 2).", r`T(x, y, z) = (1, 2)`),
      paso("Igualamos componente a componente.", r`x + y = 1,\quad y + z = 2`),
    ], "Es un sistema de dos ecuaciones y tres incógnitas."),
    duda("av-parametro", "¿Por qué tomamos y como parámetro?", [
      paso("Notamos que y aparece en las dos ecuaciones.", r`y = t`),
      paso("Despejamos x y z en cada una.", r`x = 1 - t,\quad z = 2 - t`),
    ], "Queda una familia de soluciones."),
    duda("av-separar", "¿Por qué la parte con t es el núcleo?", [
      paso("Separamos la solución.", r`(1 - t,\ t,\ 2 - t) = (1, 0, 2) + t(-1, 1, -1)`),
      paso("Comprobamos que el vector de t va al cero.", r`T(-1, 1, -1) = (0, 0)`),
    ], "Un vector particular más el núcleo."),
  ]),
  ejercicio(10, "antiimagen-recta", [
    duda("ar-implicita", "¿Cómo sale la implícita de U?", [
      paso("Escribimos los vectores de U.", r`\lambda(1, 1) = (\lambda, \lambda)`),
      paso("Vemos que sus dos componentes son iguales.", r`y_1 = y_2`),
    ], "Es una recta: una implícita."),
    duda("ar-exigir", "¿Por qué exigimos la implícita a T(x, y, z)?", [
      paso("Recordamos que queremos los vectores cuya imagen está en U.", r`T(v) \in U`),
      paso("Sustituimos las componentes de T y simplificamos.", r`(x + y) - (y + z) = x - z`),
    ], "Sale una ecuación en x, y, z."),
    duda("ar-dimension", "¿Por qué la dimensión es 2?", [
      paso("Contamos las incógnitas.", r`3`),
      paso("Restamos las implícitas independientes.", r`3 - 1 = 2`),
    ], "La antiimagen es un plano."),
    duda("ar-nucleo", "¿Por qué comprobamos el núcleo?", [
      paso("Recordamos que el núcleo siempre está en la antiimagen de un subespacio.", r`T(k) = 0 \in U`),
      paso("Sustituimos su vector en la implícita.", r`1 - 1 = 0`),
    ], "Se cumple: sirve de comprobación."),
  ]),

  // ── Exámenes y hojas ───────────────────────────────────────────────────
  ejercicio(11, "matriz-datos-sueltos", [
    duda("ms-b1", "¿Por qué con B₁ los datos ya son las columnas?", [
      paso("Leemos los vectores de B₁ en orden.", r`e_1 + e_3,\ e_1 + e_2,\ e_3`),
      paso("Escribimos sus imágenes: la primera es cero porque está en el núcleo.", r`0,\ (0,1,1,0),\ (0,1,0,1)`),
    ], "En C esas imágenes ya están en coordenadas."),
    duda("ms-despejar", "¿Cómo despejamos T(e₁) y T(e₂)?", [
      paso("Usamos que e₁ + e₃ va al cero.", r`T(e_1) = -T(e_3) = (0, -1, 0, -1)`),
      paso("Restamos T(e₁) al dato de e₁ + e₂.", r`(0, 1, 1, 0) - (0, -1, 0, -1) = (0, 2, 1, 1)`),
    ], "Con T(e₃) ya tenemos las tres."),
    duda("ms-c1", "¿Cómo pasamos coordenadas a C₁?", [
      paso("Escribimos una combinación genérica de C₁.", r`(a + b + c + d,\ b,\ c,\ d)`),
      paso("Igualamos a un vector y despejamos a.", r`a = y_1 - y_2 - y_3 - y_4`),
    ], "Las otras tres coordenadas no cambian."),
    duda("ms-columnas", "¿Cómo sale la primera columna?", [
      paso("Aplicamos el cambio a T(e₁).", r`(0, -1, 0, -1) \to (0 + 1 - 0 + 1,\ -1,\ 0,\ -1)`),
      paso("Hacemos la cuenta.", r`(2, -1, 0, -1)`),
    ], "Con las otras dos se hace igual."),
  ]),
  ejercicio(12, "nucleo-tipo", [
    duda("nt-matriz", "¿Por qué la primera fila de A es nula?", [
      paso("Miramos la primera componente de las tres imágenes.", r`(0,\ldots),\ (0,\ldots),\ (0,\ldots)`),
      paso("Comprobamos que ninguna imagen tiene nada en e′₁.", r`0,\ 0,\ 0`),
    ], "Toda imagen tiene la primera componente nula."),
    duda("nt-resolver", "¿Cómo resolvemos el sistema?", [
      paso("Tomamos la tercera ecuación.", r`y = 0`),
      paso("Sustituimos en la cuarta.", r`-x + z = 0 \Rightarrow z = x`),
    ], "La segunda da lo mismo."),
    duda("nt-implicitas", "¿Por qué el núcleo tiene dos implícitas?", [
      paso("Contamos: dimensión 3 menos dimensión 1.", r`3 - 1 = 2`),
      paso("Tomamos las dos ecuaciones independientes que quedan.", r`y = 0,\quad x - z = 0`),
    ], "Describen la recta generada por (1, 0, 1)."),
    duda("nt-imagen", "¿Por qué la imagen tiene dimensión 2?", [
      paso("Aplicamos el teorema de la dimensión.", r`3 = 1 + \dim \operatorname{Im} T`),
      paso("Tomamos dos imágenes que no son proporcionales.", r`(0,1,1,0),\ (0,1,0,1)`),
    ], "Son una base de la imagen."),
    duda("nt-tipo", "¿Cómo decidimos el tipo?", [
      paso("Miramos el núcleo: no es solo el cero.", r`\ker T = \langle (1,0,1) \rangle`),
      paso("Comparamos la imagen con el espacio de llegada.", r`2 < 4`),
    ], "Ni inyectiva ni suprayectiva."),
  ]),
  ejercicio(13, "imagen-dos-bases", [
    duda("id-linealidad", "¿Por qué podemos repartir T?", [
      paso("Usamos la linealidad para separar la combinación.", r`2T(e_1) + T(e_2) - T(e_3)`),
      paso("Sustituimos las imágenes de la base.", r`2(0,-1,0,-1) + (0,2,1,1) - (0,1,0,1)`),
    ], "Solo queda sumar."),
    duda("id-suma", "¿Cómo sumamos?", [
      paso("Sumamos la segunda componente.", r`-2 + 2 - 1 = -1`),
      paso("Sumamos la cuarta.", r`-2 + 1 - 1 = -2`),
    ], "La primera es 0 y la tercera, 1."),
    duda("id-c1", "¿Cómo sale la primera coordenada en C₁?", [
      paso("Aplicamos la fórmula del cambio.", r`y_1 - y_2 - y_3 - y_4`),
      paso("Sustituimos.", r`0 + 1 - 1 + 2 = 2`),
    ], "Las otras se copian."),
    duda("id-vacia", "¿Por qué la antiimagen es vacía?", [
      paso("Recordamos que la primera fila de A es nula.", r`T(x,y,z) = (0,\ \ldots)`),
      paso("Comparamos con el vector, que tiene un 2 en esa componente.", r`0 = 2`),
    ], "El sistema es incompatible: no hay ningún vector."),
  ]),
  ejercicio(14, "matriz-imagen-r4", [
    duda("mi-filas", "¿Por qué los coeficientes van en filas?", [
      paso("Notamos que cada componente de f es una fila de A.", r`x_1 + 2x_2 + x_3 + 3x_4 \to (1, 2, 1, 3)`),
      paso("Recordamos que A por X da esas componentes.", r`Y = AX`),
    ], "Las columnas son las imágenes de la base."),
    duda("mi-escalonar", "¿Cómo escalonamos?", [
      paso("Hacemos ceros en la primera columna.", r`F_2 - 2F_1 = (0, -1, -1, -1),\quad F_4 - F_1 = (0, 0, 0, 1)`),
      paso("Sumamos la nueva segunda a la tercera.", r`(0,1,1,1) + (0,-1,-1,-1) = 0`),
    ], "Quedan tres filas no nulas."),
    duda("mi-sobra", "¿Cómo vemos que sobra la segunda columna?", [
      paso("Sumamos la primera y la tercera columna.", r`(1,2,0,1) + (1,1,1,1) = (2,3,1,2)`),
      paso("Comparamos con la segunda.", r`(2, 3, 1, 2)`),
    ], "Coinciden: las otras tres son base."),
    duda("mi-implicita", "¿De dónde sale −2x₁ + x₂ + x₃ = 0?", [
      paso("Planteamos una ecuación que cumplan las tres columnas.", r`ax_1 + bx_2 + cx_3 + dx_4 = 0`),
      paso("Sustituimos las columnas y resolvemos.", r`d = 0,\quad c = b,\quad a = -2b`),
      paso("Tomamos b igual a 1.", r`-2x_1 + x_2 + x_3 = 0`),
    ], "Comprobamos con la cuarta columna: −6 + 5 + 1 = 0."),
    duda("mi-nucleo", "¿Por qué el núcleo tiene dimensión 1?", [
      paso("Aplicamos el teorema de la dimensión.", r`4 = \dim \ker f + 3`),
      paso("Despejamos.", r`\dim \ker f = 1`),
    ], "Es la recta generada por (1, −1, 1, 0)."),
  ]),
  ejercicio(15, "matriz-polinomios", [
    duda("mp-e1", "¿Por qué f(e₁) es cero?", [
      paso("Restamos los dos primeros vectores.", r`(1,1,1,1) - (0,1,1,1) = e_1`),
      paso("Restamos sus imágenes, que son iguales.", r`f(e_1) = (1 + 2x + x^3) - (1 + 2x + x^3)`),
    ], "Sale el polinomio nulo."),
    duda("mp-e2", "¿Cómo sale f(e₂)?", [
      paso("Restamos los vectores.", r`(0,1,1,1) - (0,0,1,1) = e_2`),
      paso("Restamos los polinomios término a término.", r`(1 + 1) + (2 - 3)x + (0 - 2)x^2 + (1 - 3)x^3`),
    ], "Queda 2 − x − 2x² − 2x³."),
    duda("mp-e3", "¿Y f(e₃)?", [
      paso("Restamos los vectores.", r`(0,0,1,1) - (0,0,0,1) = e_3`),
      paso("Restamos los polinomios.", r`(-1 - 1) + (3 + 2)x + 2x^2 + (3 - 1)x^3`),
    ], "Queda −2 + 5x + 2x² + 2x³."),
    duda("mp-columnas", "¿Cómo pasamos los polinomios a columnas?", [
      paso("Escribimos los coeficientes en el orden 1, x, x², x³.", r`2 - x - 2x^2 - 2x^3 \to (2, -1, -2, -2)`),
      paso("Ponemos cada imagen en su columna; la cuarta es el último dato.", r`1 - 2x + x^3 \to (1, -2, 0, 1)`),
    ], "La primera columna es nula."),
  ]),
  ejercicio(16, "nucleo-polinomios", [
    duda("np-escalonar", "¿Cómo escalonamos M?", [
      paso("Intercambiamos las dos primeras filas para tener un −1 arriba.", r`F_1,\ F_2 \text{ cambiadas}`),
      paso("Hacemos ceros con esa fila y luego con la que tiene el 8.", r`(0,0,8,-3),\ (0,0,0,1),\ (0,0,0,0)`),
    ], "Tres filas no nulas: rango 3."),
    duda("np-resolver", "¿Por qué solo x₁ queda libre?", [
      paso("Leemos las ecuaciones de abajo arriba.", r`x_4 = 0,\quad 8x_3 = 0`),
      paso("Sustituimos en la primera.", r`-x_2 = 0`),
    ], "x₁ no aparece: es el parámetro."),
    duda("np-imagen", "¿Por qué escalonamos las columnas?", [
      paso("Escribimos las columnas no nulas como filas.", r`(2,-1,-2,-2),\ (-2,5,2,2),\ (1,-2,0,1)`),
      paso("Escalonamos y quedan tres filas libres.", r`(1,-2,0,1),\ (0,1,2,4),\ (0,0,1,2)`),
    ], "Pasadas a polinomios son la base."),
    duda("np-implicita", "¿Cómo comprobamos la implícita?", [
      paso("Sustituimos el primer polinomio.", r`1 + 2 \cdot 0 - 1 = 0`),
      paso("Sustituimos el segundo.", r`0 + 2 \cdot 2 - 4 = 0`),
      paso("Sustituimos el tercero.", r`0 + 2 \cdot 1 - 2 = 0`),
    ], "Los tres la cumplen: es la implícita."),
  ]),
  ejercicio(17, "semejantes-det", [
    duda("sd-semejantes", "¿Por qué M y A son semejantes?", [
      paso("Recordamos que en un endomorfismo se usa la misma base a la salida y a la llegada.", r`Q = P`),
      paso("Sustituimos en la fórmula del cambio de base.", r`M = Q^{-1}AP = P^{-1}AP`),
    ], "Las dos matrices son semejantes."),
    duda("sd-producto", "¿Qué propiedad usamos?", [
      paso("Recordamos que el determinante de un producto es el producto.", r`\det(XY) = \det X \det Y`),
      paso("La aplicamos a los tres factores.", r`\det(P^{-1}) \det A \det P`),
    ], "Los números conmutan."),
    duda("sd-uno", "¿Por qué los de P se anulan?", [
      paso("Juntamos los dos factores de P.", r`\det(P^{-1}) \det P = \det(P^{-1}P)`),
      paso("Usamos que la inversa de P por P es la identidad.", r`\det I = 1`),
    ], "Se cancelan entre sí."),
    duda("sd-conclusion", "¿Entonces es cierto siempre?", [
      paso("Notamos que no hemos usado ninguna base concreta.", r`P \text{ cualquiera inversible}`),
      paso("Concluimos la igualdad.", r`\det M = \det A`),
    ], "Sí: el determinante no depende de la base."),
  ]),
];
