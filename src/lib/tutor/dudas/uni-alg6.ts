import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Álgebra Lineal: dudas de alumno de cada ejercicio del cuaderno `alg6-ejercicios` (Tema 6,
 * Geometría euclídea; `ejercicios/uni-alg/EuclideoEjercicios.tsx`, con los de examen detrás). Una duda por paso, en
 * orden: la primera va al paso 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Álgebra Lineal";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `ualg6-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, doubts: Doubt[]): ExerciseDoubts => ({
  id: `alg6-${slug}`,
  setId: "alg6-ejercicios",
  index,
  course: COURSE,
  sections: doubts.map((doubt, k) => ({ at: k + 1, doubts: [doubt] })),
});

export const DUDAS_UNI_ALG6: ExerciseDoubts[] = [
  // ── Propios ────────────────────────────────────────────────────────────
  ejercicio(0, "cuales-escalares", [
    duda("ce-positivo", "¿Por qué es positivo siempre?", [
      paso("Sustituimos y por x.", r`x \cdot x = x_1^2 + 2x_2^2`),
      paso("Vemos que es una suma de cuadrados con coeficientes positivos.", r`x_1^2 + 2x_2^2 = 0 \Rightarrow x_1 = x_2 = 0`),
    ], "Solo se anula en el vector nulo."),
    duda("ce-orden", "¿Cómo se calculan esos dos productos?", [
      paso("Sustituimos x = (1, 0), y = (0, 1) en la fórmula.", r`1 \cdot 0 + 1 \cdot 1 + 0 \cdot 1 = 1`),
      paso("Cambiamos los papeles.", r`0 \cdot 1 + 0 \cdot 0 + 1 \cdot 0 = 0`),
    ], "Falta el término x₂y₁ para que sea simétrica."),
    duda("ce-negativo", "¿Basta un solo vector?", [
      paso("Recordamos lo que pide la definición.", r`x \cdot x > 0\ \text{para todo}\ x \ne 0`),
      paso("Encontramos uno que no lo cumple.", r`e_2 \cdot e_2 = -1`),
    ], "Sí: un contraejemplo es suficiente."),
  ]),
  ejercicio(1, "gram-polinomios", [
    duda("gp-integral", "¿Por qué 1 · 1 es la integral de 1?", [
      paso("Sustituimos los dos polinomios por 1.", r`p(x)q(x) = 1 \cdot 1 = 1`),
      paso("Integramos entre 0 y 1.", r`\int_0^1 dx = 1 - 0`),
    ], "El producto escalar es el de la definición, no el de multiplicar números."),
    duda("gp-cuadrado", "¿De dónde sale 1/3?", [
      paso("Buscamos la primitiva.", r`\int x^2\,dx = \frac{x^3}{3}`),
      paso("Evaluamos en los extremos.", r`\frac{1}{3} - 0`),
    ], "Es el cuadrado escalar del polinomio x."),
    duda("gp-colocar", "¿Dónde va cada producto?", [
      paso("Numeramos la base.", r`u_1 = 1,\quad u_2 = x`),
      paso("Colocamos el producto de los vectores i y j en la fila i, columna j.", r`g_{12} = g_{21} = \frac{1}{2}`),
    ], "Por eso la matriz sale simétrica."),
    duda("gp-coordenadas", "¿Por qué 1 + 2x es (1, 2)?", [
      paso("Escribimos el polinomio con la base.", r`1 + 2x = 1 \cdot 1 + 2 \cdot x`),
      paso("Multiplicamos la fila por G.", r`\left(1 + 2 \cdot \frac{1}{2},\ \frac{1}{2} + 2 \cdot \frac{1}{3}\right)`),
    ], "La segunda componente es 1/2 + 2/3 = 7/6."),
    duda("gp-comprobar", "¿Cómo lo comprobamos con la integral?", [
      paso("Multiplicamos los dos polinomios.", r`(1 + 2x)(3 - x) = 3 + 5x - 2x^2`),
      paso("Integramos entre 0 y 1.", r`3 + \frac{5}{2} - \frac{2}{3} = \frac{29}{6}`),
    ], "Sale lo mismo por los dos caminos."),
  ]),
  ejercicio(2, "gram-cuadrado", [
    duda("gc-mitad", "¿Por qué se pone 2 y no 4?", [
      paso("Desarrollamos el cuadrado escalar con una matriz simétrica.", r`g_{11}x_1^2 + 2g_{12}x_1x_2 + g_{22}x_2^2`),
      paso("Igualamos los coeficientes del término cruzado.", r`2g_{12} = 4 \Rightarrow g_{12} = 2`),
    ], "El 4 se reparte entre dos posiciones."),
    duda("gc-fila", "¿Cómo sale (3, 7)?", [
      paso("Multiplicamos la fila por cada columna de G.", r`1 + 2 = 3,\quad 2 + 5 = 7`),
      paso("Multiplicamos el resultado por v.", r`3 \cdot 3 + 7 \cdot (-1) = 2`),
    ], "Coincide con el producto usual, pero es casualidad."),
    duda("gc-columnas", "¿Por qué van en columnas?", [
      paso("Escribimos el paso de las coordenadas nuevas a las antiguas.", r`x = C\,\hat x`),
      paso("Probamos con el segundo vector de la base nueva.", r`C(0, 1)^t = (-2, 1)^t`),
    ], "La columna j es el vector j de la base nueva."),
    duda("gc-cambio", "¿Por qué C traspuesta y no la inversa?", [
      paso("Sustituimos el cambio en el producto.", r`x^t G y = (C\hat x)^t G (C\hat y)`),
      paso("Agrupamos las matrices del centro.", r`\hat x^t (C^t G C)\, \hat y`),
    ], "La traspuesta aparece al trasponer Cx."),
  ]),
  ejercicio(3, "parametro-positivo", [
    duda("pp-simetrica", "¿Por qué miramos primero la simetría?", [
      paso("Recordamos que un producto escalar no depende del orden.", r`e_i \cdot e_j = e_j \cdot e_i`),
      paso("Comprobamos que G coincide con su traspuesta.", r`g_{12} = g_{21} = 2,\quad g_{23} = g_{32} = 1`),
    ], "Sin simetría no hay nada más que mirar."),
    duda("pp-menor2", "¿Qué menor es ese?", [
      paso("Tomamos las dos primeras filas y columnas.", r`\begin{vmatrix} 1 & 2 \\ 2 & a \end{vmatrix}`),
      paso("Multiplicamos en cruz.", r`1 \cdot a - 2 \cdot 2 = a - 4`),
    ], "Siempre se empieza por la esquina superior izquierda."),
    duda("pp-det", "¿Cómo se desarrolla por la primera fila?", [
      paso("Escribimos los dos menores que no van con 0.", r`1 \cdot \begin{vmatrix} a & 1 \\ 1 & 1 \end{vmatrix} - 2 \cdot \begin{vmatrix} 2 & 1 \\ 0 & 1 \end{vmatrix}`),
      paso("Calculamos cada uno.", r`(a - 1) - 2 \cdot 2 = a - 5`),
    ], "El tercer término es 0."),
    duda("pp-juntar", "¿Qué pasa con a = 4,5?", [
      paso("Comprobamos el menor de orden 2.", r`4{,}5 - 4 = 0{,}5 > 0`),
      paso("Comprobamos el de orden 3.", r`4{,}5 - 5 = -0{,}5 < 0`),
    ], "Falla uno, así que no es un producto escalar."),
  ]),
  ejercicio(4, "angulo-r3", [
    duda("an-norma", "¿Cómo se calcula la norma?", [
      paso("Multiplicamos el vector por sí mismo.", r`u \cdot u = 1^2 + 2^2 + 2^2 = 9`),
      paso("Hacemos la raíz.", r`\lVert u \rVert = \sqrt 9 = 3`),
    ], "Es la longitud del vector."),
    duda("an-producto", "¿Por qué sale 11?", [
      paso("Multiplicamos las componentes de cada posición.", r`1 \cdot 3,\quad 2 \cdot 0,\quad 2 \cdot 4`),
      paso("Sumamos los tres resultados.", r`3 + 0 + 8 = 11`),
    ], "Al ser positivo, el ángulo es agudo."),
    duda("an-coseno", "¿De dónde sale esa fórmula?", [
      paso("Escribimos la relación entre producto y ángulo.", r`u \cdot v = \lVert u \rVert\,\lVert v \rVert\cos\theta`),
      paso("Despejamos el coseno.", r`\cos\theta = \frac{u \cdot v}{\lVert u \rVert\,\lVert v \rVert}`),
    ], "Aquí el ángulo es de unos 43°."),
    duda("an-distancia", "¿Cómo pasa la raíz de 12 a 2 por raíz de 3?", [
      paso("Separamos el cuadrado que hay dentro.", r`12 = 4 \cdot 3`),
      paso("Sacamos la raíz de 4.", r`\sqrt{12} = 2\sqrt 3`),
    ], "La distancia es la norma de la diferencia."),
  ]),
  ejercicio(5, "gram-schmidt-r3", [
    duda("gs-primero", "¿Hay que empezar por el primero?", [
      paso("Elegimos el orden que queramos.", r`u_1 = v_1`),
      paso("Calculamos su cuadrado, que hace falta para dividir.", r`1 + 1 + 0 = 2`),
    ], "Con otro orden sale otra base, también válida."),
    duda("gs-segundo", "¿De dónde sale el 1/2?", [
      paso("Calculamos el producto de v₂ y u₁.", r`(1, 0, 1) \cdot (1, 1, 0) = 1`),
      paso("Dividimos entre el cuadrado de u₁.", r`\frac{v_2 \cdot u_1}{u_1 \cdot u_1} = \frac{1}{2}`),
    ], "Multiplicar luego por 2 no cambia la dirección."),
    duda("gs-tercero", "¿Cómo salen los dos coeficientes?", [
      paso("Multiplicamos v₃ por u₁.", r`(0, 1, 1) \cdot (1, 1, 0) = 1,\quad \frac{1}{2}`),
      paso("Multiplicamos v₃ por u₂.", r`(0, 1, 1) \cdot (1, -1, 2) = 1,\quad \frac{1}{6}`),
    ], "Se le quitan las dos partes a la vez."),
    duda("gs-normas", "¿Por qué dividimos al final?", [
      paso("Trabajamos antes con números enteros.", r`u_2 = (1, -1, 2)`),
      paso("Dividimos cada vector entre su norma.", r`\frac{1}{\sqrt 6}(1, -1, 2)`),
    ], "Así las raíces no molestan en las cuentas."),
  ]),
  ejercicio(6, "suplemento-recta", [
    duda("sr-resolver", "¿Por qué sale una recta?", [
      paso("Contamos las ecuaciones independientes.", r`\dim U = 3 - 2 = 1`),
      paso("Damos a z el valor 1.", r`y = -1,\quad x = -1 - 2 = -3`),
    ], "Un solo parámetro da un solo vector."),
    duda("sr-coeficientes", "¿Por qué valen los coeficientes?", [
      paso("Leemos la ecuación como un producto usual.", r`x - y + 2z = (1, -1, 2) \cdot (x, y, z)`),
      paso("Usamos que vale 0 para todo vector de U.", r`(1, -1, 2) \cdot u = 0`),
    ], "Con otro producto escalar no sería así."),
    duda("sr-ecuacion", "¿Cómo sale la ecuación del suplemento?", [
      paso("Pedimos que el producto con el vector de U sea 0.", r`(-3, -1, 1) \cdot (x, y, z) = 0`),
      paso("Cambiamos de signo si queremos.", r`3x + y - z = 0`),
    ], "Es la misma ecuación."),
    duda("sr-dimension", "¿Tienen que sumar siempre 3?", [
      paso("Escribimos la descomposición del espacio.", r`E = U \oplus U^{\perp}`),
      paso("Sumamos las dimensiones.", r`\dim U + \dim U^{\perp} = \dim E`),
    ], "Sí: es una buena comprobación."),
  ]),
  ejercicio(7, "dos-partes", [
    duda("dp-productos", "¿Por qué hacen falta esos dos productos?", [
      paso("Buscamos k para que el resto sea ortogonal a u.", r`(v - k\,u) \cdot u = 0`),
      paso("Despejamos k.", r`k = \frac{v \cdot u}{u \cdot u}`),
    ], "Son el numerador y el denominador."),
    duda("dp-parte", "¿Cómo sale el vector p?", [
      paso("Simplificamos la fracción.", r`\frac{9}{6} = \frac{3}{2}`),
      paso("Multiplicamos cada componente de u.", r`\frac{3}{2}(1, 2, 1) = \left(\frac{3}{2}, 3, \frac{3}{2}\right)`),
    ], "Es proporcional a u, como se pedía."),
    duda("dp-resta", "¿Por qué restamos?", [
      paso("Escribimos lo que tiene que cumplirse.", r`v = p + w`),
      paso("Despejamos w.", r`w = (4, 1, 3) - \left(\frac{3}{2}, 3, \frac{3}{2}\right)`),
    ], "Así las dos partes suman v."),
    duda("dp-comprobar", "¿Cómo se hace la comprobación?", [
      paso("Multiplicamos componente a componente.", r`\frac{5}{2} \cdot 1 - 2 \cdot 2 + \frac{3}{2} \cdot 1`),
      paso("Sumamos.", r`4 - 4 = 0`),
    ], "Si no da 0, hay un error en p."),
  ]),
  ejercicio(8, "proyeccion-plano", [
    duda("pl-normal", "¿Por qué (1, 1, 1)?", [
      paso("Leemos la ecuación como un producto usual.", r`(1, 1, 1) \cdot (x, y, z) = 0`),
      paso("Contamos dimensiones.", r`\dim U^{\perp} = 3 - 2 = 1`),
    ], "Ese vector es ortogonal a todo el plano."),
    duda("pl-recta", "¿Por qué proyectamos sobre la recta y no sobre el plano?", [
      paso("Comparamos el trabajo: el plano pide una base ortogonal de dos vectores.", r`\dim U = 2`),
      paso("Calculamos con uno solo.", r`v \cdot n = 1 + 2 + 6 = 9,\quad n \cdot n = 3`),
    ], "La recta da la respuesta con una división."),
    duda("pl-resta", "¿Por qué la resta es la proyección sobre U?", [
      paso("Descomponemos v en sus dos partes.", r`v = p + q,\quad p \in U,\ q \in U^{\perp}`),
      paso("Comprobamos que p está en el plano.", r`-2 - 1 + 3 = 0`),
    ], "Cumple la ecuación de U."),
    duda("pl-distancia", "¿Por qué la distancia es esa norma?", [
      paso("Medimos de v al punto más cercano de U, que es p.", r`d(v, U) = \lVert v - p \rVert`),
      paso("Sacamos factor común.", r`\lVert 3(1, 1, 1) \rVert = 3\sqrt 3`),
    ], "Lo que falta para llegar al plano es la parte ortogonal."),
  ]),
  ejercicio(9, "simetrico-gram", [
    duda("sg-producto", "¿Por qué miramos GA y no A?", [
      paso("Escribimos la condición de simetría con matrices.", r`x^t G A y = x^t A^t G y`),
      paso("Igualamos las matrices del centro.", r`GA = A^t G = (GA)^t`),
    ], "Con el producto usual G es la identidad y basta con A."),
    duda("sg-igualar", "¿Qué números hay que igualar?", [
      paso("Comparamos la matriz con su traspuesta.", r`(GA)_{12} = (GA)_{21}`),
      paso("Despejamos a.", r`a = 3 - 3 = 0`),
    ], "La diagonal no pone ninguna condición."),
    duda("sg-triangular", "¿Por qué se leen en la diagonal?", [
      paso("Escribimos el determinante.", r`\begin{vmatrix} 1 - \lambda & 0 \\ 1 & 3 - \lambda \end{vmatrix} = (1 - \lambda)(3 - \lambda)`),
      paso("Buscamos cuándo se anula.", r`\lambda = 1,\ \lambda = 3`),
    ], "Pasa en todas las matrices triangulares."),
    duda("sg-sistemas", "¿Cómo sale (2, −1)?", [
      paso("Restamos 1 en la diagonal.", r`A - I = \begin{pmatrix} 0 & 0 \\ 1 & 2 \end{pmatrix}`),
      paso("Resolvemos la única ecuación.", r`x + 2y = 0 \Rightarrow (2, -1)`),
    ], "Con el 3 queda x = 0, y el vector es (0, 1)."),
    duda("sg-ortogonal", "¿Y con el producto usual?", [
      paso("Multiplicamos sin G.", r`0 \cdot 2 + 1 \cdot (-1) = -1`),
      paso("Comparamos con el resultado con G.", r`1 \cdot 2 + 2 \cdot (-1) = 0`),
    ], "Son ortogonales para este producto, no para el usual."),
  ]),
  ejercicio(10, "diagonal-ortogonal", [
    duda("do-valores", "¿Cómo se ven los valores propios sin desarrollar?", [
      paso("Restamos 1 en la diagonal: quedan tres filas iguales.", r`\operatorname{rg}(A - I) = 1 \Rightarrow \dim S(1) = 2`),
      paso("Usamos la traza para el que falta.", r`6 - 1 - 1 = 4`),
    ], "Al ser simétrica, 1 es exactamente doble."),
    duda("do-s4", "¿Por qué (1, 1, 1) es de valor 4?", [
      paso("Sumamos cada fila de A.", r`2 + 1 + 1 = 4`),
      paso("Escribimos el producto.", r`A(1, 1, 1)^t = 4(1, 1, 1)^t`),
    ], "Pasa siempre que todas las filas suman lo mismo."),
    duda("do-elegir", "¿Cómo elegimos dos que ya sean ortogonales?", [
      paso("Tomamos uno cualquiera del plano.", r`(1, -1, 0)`),
      paso("Buscamos otro del plano ortogonal a él.", r`x - y = 0,\ x + y + z = 0 \Rightarrow (1, 1, -2)`),
    ], "También se puede hacer con Gram-Schmidt."),
    duda("do-normas", "¿Por qué hay que dividir entre la norma?", [
      paso("Pedimos columnas unitarias.", r`P^t P = I`),
      paso("Dividimos cada vector.", r`\frac{1}{\sqrt 3}(1, 1, 1)`),
    ], "Sin dividir, la inversa no sería la traspuesta."),
    duda("do-orden", "¿Importa el orden de las columnas?", [
      paso("Colocamos primero el vector de valor 4.", r`P = (p_1\ p_2\ p_3)`),
      paso("Escribimos los valores en el mismo orden.", r`4,\ 1,\ 1`),
    ], "Con otro orden, D cambia igual."),
  ]),
  // ── De examen y de la hoja ─────────────────────────────────────────────
  ejercicio(11, "gram-condiciones", [
    duda("co-norma", "¿Por qué la raíz de 2 pasa a ser 2?", [
      paso("Recordamos la definición de norma.", r`\lVert e_2 \rVert = \sqrt{e_2 \cdot e_2}`),
      paso("Elevamos al cuadrado.", r`e_2 \cdot e_2 = 2`),
    ], "En la diagonal de G van los cuadrados."),
    duda("co-proyeccion", "¿Cómo se usa la condición ii?", [
      paso("Desarrollamos el numerador.", r`3\,e_1 \cdot e_1 + e_2 \cdot e_1 = 3 + e_1 \cdot e_2`),
      paso("Igualamos el coeficiente de e₁ a 2.", r`3 + e_1 \cdot e_2 = 2`),
    ], "El denominador es 1, porque e₁ es unitario."),
    duda("co-base", "¿De dónde salen esos dos vectores?", [
      paso("Despejamos x en la ecuación de U.", r`x = 2y + 2z`),
      paso("Damos valores a los parámetros.", r`(2, 1, 0),\quad (2, 0, 1)`),
    ], "Son 2e₁ + e₂ y 2e₁ + e₃."),
    duda("co-primero", "¿Cómo se desarrolla ese producto?", [
      paso("Multiplicamos término a término.", r`4\,e_1 \cdot e_1 - 2\,e_1 \cdot e_3 + 2\,e_2 \cdot e_1 - e_2 \cdot e_3`),
      paso("Sustituimos lo que ya sabemos.", r`4 - 2\,e_1 \cdot e_3 - 2 - 0 = 0`),
    ], "Queda 2 = 2 e₁ · e₃."),
    duda("co-segundo", "¿Por qué desaparece el término cruzado?", [
      paso("Reconocemos una suma por diferencia.", r`(a + b) \cdot (a - b) = a \cdot a - b \cdot b`),
      paso("Sustituimos con a = 2e₁ y b = e₃.", r`4 \cdot 1 - e_3 \cdot e_3`),
    ], "Los dos productos cruzados se anulan entre sí."),
    duda("co-montar", "¿Cómo sabemos que es un producto escalar?", [
      paso("Calculamos los menores.", r`\Delta_1 = 1,\quad \Delta_2 = 2 - 1 = 1`),
      paso("Calculamos el determinante.", r`\Delta_3 = 8 - 4 - 2 = 2`),
    ], "Los tres son positivos."),
    duda("co-w", "¿Por qué el suplemento es solo esa recta?", [
      paso("Contamos dimensiones.", r`\dim U^{\perp} = 3 - 2 = 1`),
      paso("Usamos un vector ortogonal a U.", r`w = 2e_1 - e_3`),
    ], "Un vector no nulo basta para generar una recta."),
    duda("co-productos", "¿Cómo se usa la fila wG?", [
      paso("Multiplicamos por v.", r`(1, -2, -2) \cdot (2, 1, 4) = 2 - 2 - 8`),
      paso("Multiplicamos por w.", r`(1, -2, -2) \cdot (2, 0, -1) = 2 + 2`),
    ], "La fila sirve para los dos productos."),
    duda("co-restar", "¿Por qué no proyectamos directamente sobre U?", [
      paso("Recordamos que haría falta una base ortogonal de U.", r`(2, 1, 0),\ (2, 0, 1)\ \text{no lo es}`),
      paso("Restamos la parte ortogonal, que solo pide un vector.", r`v - \frac{v \cdot w}{w \cdot w}\,w`),
    ], "Se llega al mismo vector con menos cuentas."),
  ]),
  ejercicio(12, "simetrico-parametro", [
    duda("sp-matrices", "¿Por qué a/2 y no a?", [
      paso("Repartimos el coeficiente entre dos posiciones.", r`g_{13} = g_{31} = \frac{a}{2}`),
      paso("Hacemos lo mismo con el término x₁x₂.", r`g_{12} = g_{21} = 1`),
    ], "Los cuadrados van enteros en la diagonal."),
    duda("sp-ga", "¿Cómo sale el primer elemento de GA?", [
      paso("Tomamos la primera fila de G y la primera columna de A.", r`\left(2, 1, \frac{a}{2}\right),\quad (-2, 1, 1)`),
      paso("Multiplicamos y sumamos.", r`-4 + 1 + \frac{a}{2} = \frac{a}{2} - 3`),
    ], "Los demás se calculan igual."),
    duda("sp-condicion", "¿Salen dos ecuaciones distintas?", [
      paso("Comparamos las posiciones (1, 2) y (2, 1).", r`\frac{a}{2} = 0`),
      paso("Comparamos las posiciones (2, 3) y (3, 2).", r`3 = \frac{a}{2} + 3`),
    ], "Las dos dicen que a = 0; la tercera pareja ya coincide."),
    duda("sp-propios", "¿Por qué −3 es doble?", [
      paso("Sumamos 3 en la diagonal: quedan tres filas iguales.", r`\operatorname{rg}(A + 3I) = 1`),
      paso("Restamos el rango.", r`\dim S(-3) = 3 - 1 = 2`),
    ], "El 0 sale porque cada fila de A suma 0."),
    duda("sp-p", "¿Vale cualquier par de vectores del plano?", [
      paso("Comprobamos que cumplen la ecuación.", r`1 - 1 + 0 = 0,\quad 1 + 0 - 1 = 0`),
      paso("Pedimos que sean independientes.", r`|P| \ne 0`),
    ], "Para diagonalizar, sí; para una base ortonormal hay que elegir mejor."),
    duda("sp-ortogonal", "¿Cómo sale (1, 1, −2)?", [
      paso("Pedimos que el producto con (1, −1, 0) sea 0.", r`x_1 - x_2 = 0`),
      paso("Añadimos la ecuación de S(−3).", r`2x_1 + x_3 = 0 \Rightarrow x_3 = -2x_1`),
    ], "Con x₁ = 1 sale ese vector."),
    duda("sp-normas", "¿Cómo se calculan esas normas?", [
      paso("Usamos el cuadrado escalar del enunciado con a = 0.", r`2 + 2 + 2 + 3 \cdot 4 = 18`),
      paso("Repetimos con (1, 1, 1).", r`2 + 2 + 2 + 3 = 9`),
    ], "Con el producto usual saldrían otras."),
    duda("sp-dividir", "¿Por qué no hay que comprobar el de S(0)?", [
      paso("Usamos que T es simétrico.", r`\lambda \ne \mu \Rightarrow S(\lambda) \perp S(\mu)`),
      paso("Simplificamos la norma que falta.", r`\sqrt{18} = 3\sqrt 2`),
    ], "Los de valores propios distintos ya son ortogonales."),
    duda("sp-relacion", "¿Por qué una lleva traspuesta y la otra inversa?", [
      paso("Cambiamos de base el producto escalar.", r`x^t G y = \hat x^t (Q^t G Q)\, \hat y`),
      paso("Cambiamos de base el operador.", r`\hat x \to Q\hat x \to AQ\hat x \to Q^{-1}AQ\hat x`),
    ], "Q no es ortogonal en el sentido usual, así que no coinciden."),
    duda("sp-angulo", "¿De dónde salen el 6 y el 5?", [
      paso("Calculamos la norma de u en la base C.", r`\sqrt{16 + 4 + 16} = 6`),
      paso("Calculamos la de v.", r`\sqrt{16 + 9 + 0} = 5`),
    ], "En una base ortonormal, G es la identidad."),
    duda("sp-imagen", "¿Cómo sale T(u)?", [
      paso("Multiplicamos cada coordenada por su valor propio.", r`(-3 \cdot 4,\ -3 \cdot (-2),\ 0 \cdot (-4))`),
      paso("Multiplicamos por v.", r`-48 + 18 + 0 = -30`),
    ], "Que coincida con u · T(v) es la simetría de T."),
  ]),
  ejercicio(13, "dos-diagonales", [
    duda("dd-columnas", "¿Cómo se ven los vectores propios en A?", [
      paso("Leemos la primera columna: es la imagen de e₁.", r`(2, 0, 0) = 2e_1`),
      paso("Repetimos con la tercera.", r`(0, 0, 4) = 4e_3`),
    ], "En una matriz diagonal, los vectores de la base son propios."),
    duda("dd-combinar", "¿Por qué siguen siendo propios?", [
      paso("Aplicamos T a la suma.", r`T(e_1 + e_2) = 2e_1 + 2e_2`),
      paso("Sacamos factor común.", r`2(e_1 + e_2)`),
    ], "Solo funciona porque los dos tienen el mismo valor propio."),
    duda("dd-ortogonales", "¿Dónde se ve si son ortogonales?", [
      paso("Buscamos el elemento de la fila i, columna j.", r`g_{ij} = e_i \cdot e_j`),
      paso("Miramos cuáles son 0.", r`g_{13} = 0,\quad g_{23} = 0`),
    ], "Un 0 fuera de la diagonal indica ortogonalidad."),
    duda("dd-unitarios", "¿Por qué e₁ no es unitario?", [
      paso("Leemos su cuadrado en la diagonal.", r`e_1 \cdot e_1 = 4`),
      paso("Hacemos la raíz.", r`\lVert e_1 \rVert = 2`),
    ], "Para ser unitario tendría que haber un 1."),
    duda("dd-simetrica", "¿No bastaba con ver que A es simétrica?", [
      paso("Recordamos la condición con una base cualquiera.", r`GA = (GA)^t`),
      paso("Vemos cuándo basta con A.", r`G = I \Rightarrow A = A^t`),
    ], "Esta base no es ortonormal, así que hay que calcular GA."),
    duda("dd-ortogonalizar", "¿De dónde sale el coeficiente 1?", [
      paso("Leemos los productos en G.", r`e_1 \cdot e_2 = 2,\quad e_2 \cdot e_2 = 2`),
      paso("Dividimos.", r`\frac{2}{2} = 1`),
    ], "El resultado sigue en S(2), porque combina dos vectores de S(2)."),
    duda("dd-columnasp", "¿Por qué empezamos por e₂?", [
      paso("Ponemos el orden en que hemos ortogonalizado.", r`e_2,\ e_1 - e_2,\ e_3`),
      paso("Escribimos sus coordenadas en columnas.", r`(0, 1, 0),\ (1, -1, 0),\ (0, 0, 1)`),
    ], "Con otro orden cambian de sitio los números de la diagonal."),
    duda("dd-gdiagonal", "¿Cómo sale la diagonal 2, 2, 1?", [
      paso("Calculamos el cuadrado de e₁ − e₂.", r`4 - 2 \cdot 2 + 2 = 2`),
      paso("Leemos los otros dos en G.", r`e_2 \cdot e_2 = 2,\quad e_3 \cdot e_3 = 1`),
    ], "Fuera de la diagonal hay ceros porque la base es ortogonal."),
  ]),
  ejercicio(14, "suplemento-proyeccion", [
    duda("su-filas", "¿Cómo sale la segunda fila?", [
      paso("Restamos la segunda fila de G a la tercera.", r`(0, 0, 1) - (2, 2, 0)`),
      paso("Escribimos el resultado.", r`(-2, -2, 1)`),
    ], "Es lo mismo que multiplicar (0, −1, 1) por G."),
    duda("su-ecuaciones", "¿Por qué esas filas son las ecuaciones?", [
      paso("Pedimos que el producto con el generador sea 0.", r`u^t G\,(x, y, z)^t = 0`),
      paso("Sustituimos la fila ya calculada.", r`4x + 2y + z = 0`),
    ], "Basta con los vectores de una base de U."),
    duda("su-resolver", "¿Cómo se llega a (2, −3, −2)?", [
      paso("Restamos las ecuaciones para quitar z.", r`6x + 4y = 0 \Rightarrow y = -\frac{3}{2}x`),
      paso("Sustituimos x = 2.", r`y = -3,\quad z = 4 - 6 = -2`),
    ], "Cualquier múltiplo no nulo también vale."),
    duda("su-productos", "¿Cómo sale la fila wG?", [
      paso("Multiplicamos w por las dos primeras columnas.", r`8 - 6 = 2,\quad 4 - 6 = -2`),
      paso("Multiplicamos por la tercera.", r`-2 \cdot 1 = -2`),
    ], "Con ella se calculan v · w y w · w."),
    duda("su-signo", "¿Por qué acaba sumando w?", [
      paso("Calculamos el coeficiente.", r`\frac{-14}{14} = -1`),
      paso("Restamos un número negativo.", r`v - (-1)w = v + w`),
    ], "El vector v tenía −1 veces w."),
    duda("su-comprobar", "¿Cómo se encuentran los dos coeficientes?", [
      paso("Miramos la primera componente.", r`a \cdot 1 = 2 \Rightarrow a = 2`),
      paso("Miramos la segunda.", r`-b = -2 \Rightarrow b = 2`),
    ], "La tercera cuadra: 2 + 2 = 4."),
  ]),
  ejercicio(15, "simetrico-angulos", [
    duda("sa-angulos", "¿Cómo se pasa del ángulo al producto?", [
      paso("Usamos la fórmula del ángulo.", r`u \cdot v = \lVert u \rVert\,\lVert v \rVert\cos\theta`),
      paso("Sustituimos en el segundo caso.", r`\sqrt 6 \cdot \sqrt 3 \cdot \frac{\sqrt 2}{2} = \frac{\sqrt{36}}{2} = 3`),
    ], "En el primero, 6 por 1/2 también da 3."),
    duda("sa-gram", "¿Por qué hay ceros en las esquinas?", [
      paso("Usamos que u₁ y u₃ son ortogonales.", r`u_1 \cdot u_3 = 0`),
      paso("Colocamos ese valor en sus dos posiciones.", r`g_{13} = g_{31} = 0`),
    ], "Los demás son las normas al cuadrado y los dos productos."),
    duda("sa-ga", "¿Cómo sale la segunda fila de GA?", [
      paso("Combinamos las filas de A con los números (3, 6, 3).", r`3(2, 0, 0) + 6(0, 2, 0) + 3(0, -3, -1)`),
      paso("Sumamos.", r`(6, 12 - 9, -3) = (6, 3, -3)`),
    ], "Coincide con la segunda columna: hay simetría."),
    duda("sa-s2", "¿Por qué y + z = 0?", [
      paso("Restamos 2 en la diagonal.", r`A - 2I = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & -3 & -3 \end{pmatrix}`),
      paso("Simplificamos la única fila.", r`-3y - 3z = 0 \Rightarrow y + z = 0`),
    ], "Quedan dos parámetros: x e y."),
    duda("sa-s1", "¿Cómo se ve que u₃ es propio?", [
      paso("Leemos la tercera columna de A.", r`(0, 0, -1)`),
      paso("La escribimos como múltiplo.", r`T(u_3) = -u_3`),
    ], "Como −1 es simple, su subespacio es una recta."),
    duda("sa-gs", "¿De dónde salen el 3 y el 6?", [
      paso("Multiplicamos (0, 1, −1) por u₁ con G.", r`u_2 \cdot u_1 - u_3 \cdot u_1 = 3 - 0`),
      paso("Calculamos el cuadrado de u₁.", r`u_1 \cdot u_1 = 6`),
    ], "Sale (−1/2, 1, −1), y por 2, (−1, 2, −2)."),
    duda("sa-d", "¿Por qué no hace falta ortogonalizar u₃?", [
      paso("Usamos que T es simétrico.", r`S(2) \perp S(-1)`),
      paso("Lo comprobamos con el segundo vector.", r`-u_1 \cdot u_3 + 2\,u_2 \cdot u_3 - 2\,u_3 \cdot u_3 = 0 + 6 - 6`),
    ], "Los de valores propios distintos ya son ortogonales."),
  ]),
  ejercicio(16, "descomponer-canonica", [
    duda("dc-productos", "¿Cómo se calcula v · u₂?", [
      paso("Repartimos el producto.", r`(2u_1 + u_3) \cdot u_2 = 2\,u_1 \cdot u_2 + u_3 \cdot u_2`),
      paso("Leemos los números en G.", r`2 \cdot 3 + 3 = 9`),
    ], "No hacen falta las coordenadas canónicas."),
    duda("dc-resta", "¿Por qué el paréntesis es ortogonal a u₂?", [
      paso("Multiplicamos el paréntesis por u₂.", r`2 \cdot 3 - \frac{3}{2} \cdot 6 + 3`),
      paso("Sumamos.", r`6 - 9 + 3 = 0`),
    ], "Es lo que queda al quitarle a v su parte en u₂."),
    duda("dc-canonica", "¿Cómo se despejan?", [
      paso("Sumamos los dos primeros vectores.", r`(1, -1, 1) + (0, 1, -1) = (1, 0, 0)`),
      paso("Sumamos los dos últimos.", r`(0, 1, -1) + (0, 0, 1) = (0, 1, 0)`),
    ], "El tercero ya es e₃."),
    duda("dc-termino", "¿Cómo sale e₁ · e₁ = 18?", [
      paso("Desarrollamos el cuadrado.", r`u_1 \cdot u_1 + 2\,u_1 \cdot u_2 + u_2 \cdot u_2`),
      paso("Sustituimos.", r`6 + 2 \cdot 3 + 6 = 18`),
    ], "Los otros se desarrollan igual."),
    duda("dc-faltan", "¿Cómo sale e₂ · e₂ = 15?", [
      paso("Desarrollamos el cuadrado de u₂ + u₃.", r`u_2 \cdot u_2 + 2\,u_2 \cdot u_3 + u_3 \cdot u_3`),
      paso("Sustituimos.", r`6 + 6 + 3 = 15`),
    ], "Y e₃ es u₃, de cuadrado 3."),
    duda("dc-matriz", "¿Se puede hacer con matrices?", [
      paso("Ponemos en columnas las coordenadas de la canónica en B.", r`C = \begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}`),
      paso("Aplicamos el cambio de base.", r`G_C = C^t G\, C`),
    ], "Sale la misma matriz."),
    duda("dc-filas", "¿Por qué da igual el signo de (0, −1, 0)?", [
      paso("Escribimos la ecuación con el signo menos.", r`-12x - 15y - 6z = 0`),
      paso("Multiplicamos por −1.", r`12x + 15y + 6z = 0`),
    ], "Las soluciones son las mismas."),
    duda("dc-sistema", "¿Cómo se sustituye z?", [
      paso("Dividimos la segunda ecuación entre 3.", r`4x + 5y + 2z = 0`),
      paso("Sustituimos z y agrupamos.", r`4x + 5y - 12x - 8y = -8x - 3y`),
    ], "Con x = 3, sale y = −8 y z = −18 + 32 = 14."),
  ]),
  ejercicio(17, "tabla-productos", [
    duda("tp-sitio", "¿Dónde va el −2?", [
      paso("Miramos qué vectores se multiplican.", r`e_2 \cdot e_3 = -2`),
      paso("Lo colocamos en las dos posiciones.", r`g_{23} = g_{32} = -2`),
    ], "La matriz siempre es simétrica."),
    duda("tp-fila", "¿Cómo sale (3, 5, −4)?", [
      paso("Restamos la tercera fila de G a la primera.", r`(2, 3, -1) - (-1, -2, 3)`),
      paso("Escribimos el resultado.", r`(3, 5, -4)`),
    ], "El vector a es e₁ − e₃."),
    duda("tp-gc", "¿Cómo sale la tercera columna de GC?", [
      paso("Multiplicamos G por (1, 2, −3).", r`2 + 6 + 3 = 11,\quad 3 + 10 + 6 = 19`),
      paso("Calculamos la última.", r`-1 - 4 - 9 = -14`),
    ], "Cada columna es G por un vector de la base."),
    duda("tp-comprobar", "¿Cómo comprobamos un elemento suelto?", [
      paso("Elegimos el producto del segundo por sí mismo.", r`(1, -2, 0)\,G = (-4, -7, 3)`),
      paso("Multiplicamos por el vector.", r`-4 + 14 + 0 = 10`),
    ], "Coincide con el elemento central."),
  ]),
  ejercicio(18, "desde-ortonormal", [
    duda("or-despejar", "¿Cómo se despeja e₁?", [
      paso("Escribimos u₃ con la base canónica.", r`u_3 = e_1 - e_2`),
      paso("Sumamos e₂ a los dos lados.", r`e_1 = u_3 + e_2 = u_3 - u_2`),
    ], "Se empieza por el más fácil, que es u₂ = −e₂."),
    duda("or-tercero", "¿Cómo se sustituye en el tercero?", [
      paso("Escribimos u₁ y despejamos e₃.", r`u_1 = -2e_1 - e_2 + e_3`),
      paso("Sustituimos e₁ y e₂.", r`u_1 + 2(u_3 - u_2) - u_2`),
    ], "Al agrupar queda u₁ − 3u₂ + 2u₃."),
    duda("or-coordenadas", "¿Qué indican esas ternas?", [
      paso("Leemos los coeficientes en el orden de la base.", r`e_1 = 0\,u_1 - 1\,u_2 + 1\,u_3`),
      paso("Los escribimos como vector.", r`(0, -1, 1)`),
    ], "Son coordenadas en la base ortonormal, no en la canónica."),
    duda("or-multiplicar", "¿Por qué aquí se multiplica como con el usual?", [
      paso("Escribimos la matriz de Gram de una base ortonormal.", r`G = I`),
      paso("Sustituimos en la fórmula.", r`x^t I\, y = x_1y_1 + x_2y_2 + x_3y_3`),
    ], "Cualquier producto escalar es el usual en una base ortonormal suya."),
    duda("or-comprobar", "¿Cómo se comprueba la matriz?", [
      paso("Multiplicamos u₂ por sí mismo con G.", r`(0, -1, 0)\,G = (-1, -1, -3) \Rightarrow 1`),
      paso("Multiplicamos u₂ por u₃.", r`(-1, -1, -3) \cdot (1, -1, 0) = 0`),
    ], "Unitario y ortogonal, como dice el enunciado."),
  ]),
  ejercicio(19, "angulo-base", [
    duda("ab-leer", "¿Dónde va cada coeficiente?", [
      paso("Buscamos el término de cada pareja.", r`-x_2y_3 \to g_{23} = -1`),
      paso("Ponemos 0 donde no hay término.", r`g_{12} = g_{21} = 0`),
    ], "Aquí no se reparte nada: aparecen los dos términos."),
    duda("ab-v", "¿Cómo sale vG?", [
      paso("Sumamos las tres filas de G, porque v = (1, 1, 1).", r`(1, 0, 1) + (0, 2, -1) + (1, -1, 2)`),
      paso("Escribimos el resultado.", r`(2, 1, 2)`),
    ], "Con esa fila se calculan v · v y v · w."),
    duda("ab-w", "¿Y la fila wG?", [
      paso("Combinamos las filas con los números de w.", r`2(1, 0, 1) - (0, 2, -1) + (1, -1, 2)`),
      paso("Sumamos y multiplicamos por w.", r`(3, -3, 5) \Rightarrow 6 + 3 + 5`),
    ], "El cuadrado de w es 14."),
    duda("ab-coseno", "¿Cómo se simplifica el coseno?", [
      paso("Escribimos 5 como raíz por raíz.", r`\frac{\sqrt 5 \sqrt 5}{\sqrt 5 \sqrt{14}}`),
      paso("Simplificamos.", r`\frac{\sqrt 5}{\sqrt{14}} \approx 0{,}598`),
    ], "El ángulo cuyo coseno es 0,598 mide unos 53,3°."),
    duda("ab-ya", "¿Por qué empezamos por u₁ y u₂?", [
      paso("Buscamos ceros en G.", r`u_1 \cdot u_2 = 0`),
      paso("Nos ahorramos un paso de Gram-Schmidt.", r`w_1 = u_1,\quad w_2 = u_2`),
    ], "Solo queda corregir el tercero."),
    duda("ab-tercero", "¿Cómo salen los coeficientes?", [
      paso("Leemos los productos con u₃.", r`u_3 \cdot u_1 = 1,\quad u_3 \cdot u_2 = -1`),
      paso("Dividimos entre los cuadrados.", r`\frac{1}{1} = 1,\quad \frac{-1}{2}`),
    ], "Al restar, el segundo cambia de signo y queda 1/2."),
    duda("ab-normalizar", "¿Cómo se llega a los vectores finales?", [
      paso("Dividimos el segundo entre su norma.", r`\frac{1}{\sqrt 2}(0, 1, 0) = \left(0, \frac{\sqrt 2}{2}, 0\right)`),
      paso("Multiplicamos el tercero por la inversa de la suya.", r`\sqrt 2\left(-1, \frac{1}{2}, 1\right)`),
    ], "Dividir entre la raíz de 1/2 es multiplicar por la raíz de 2."),
  ]),
  ejercicio(20, "cuadrados-escalares", [
    duda("cs-probar", "¿Por qué probamos con (0, 0, 1)?", [
      paso("Buscamos un coeficiente negativo en los cuadrados.", r`-x_3^2`),
      paso("Anulamos las otras coordenadas.", r`q(0, 0, 1) = 0 + 0 - 1`),
    ], "Un cuadrado escalar nunca da negativo."),
    duda("cs-nulo", "¿Por qué no vale si nunca es negativo?", [
      paso("Recordamos la condición completa.", r`q(x) = 0 \Rightarrow x = 0`),
      paso("Encontramos un vector no nulo que da 0.", r`q(1, 1) = (1 - 1)^2 = 0`),
    ], "Solo puede anularse en el vector nulo."),
    duda("cs-completar", "¿Cómo se completa el cuadrado?", [
      paso("Juntamos los términos con x₁.", r`2\left(x_1 + \frac{x_3}{2}\right)^2 = 2x_1^2 + 2x_1x_3 + \frac{x_3^2}{2}`),
      paso("Restamos lo que sobra al término de x₃.", r`2 - \frac{1}{2} = \frac{3}{2}`),
    ], "Con x₂ y x₄ se hace igual: 4 − 1/4 = 15/4."),
    duda("cs-despejar", "¿Qué son las coordenadas nuevas?", [
      paso("Llamamos con un nombre nuevo a cada paréntesis.", r`\hat x_1 = x_1 + \frac{x_3}{2}`),
      paso("Despejamos la antigua.", r`x_1 = \hat x_1 - \frac{\hat x_3}{2}`),
    ], "Con ellas, el cuadrado escalar no tiene términos cruzados."),
    duda("cs-base", "¿Cómo se lee la base?", [
      paso("Damos el valor 1 a una coordenada nueva y 0 a las demás.", r`\hat x_3 = 1`),
      paso("Calculamos las antiguas.", r`\left(-\frac{1}{2}, 0, 1, 0\right)`),
    ], "Ese es el tercer vector de la base."),
    duda("cs-menor", "¿Hay un vector que lo muestre en la d?", [
      paso("Probamos con (1, 1, 0).", r`1 + 1 - 4`),
      paso("Vemos el signo.", r`q(1, 1, 0) = -2 < 0`),
    ], "Es otra forma de descartarla."),
  ]),
  ejercicio(21, "dos-suplementos", [
    duda("ds-sistema", "¿Cómo sale la base de U?", [
      paso("Eliminamos x₁ en la segunda ecuación.", r`-7x_2 + 5x_3 - 5x_4 = 0`),
      paso("Damos x₃ = 7, x₄ = 0, y después x₃ = 0, x₄ = 7.", r`x_2 = 5,\ x_1 = -8;\quad x_2 = -5,\ x_1 = 1`),
    ], "Se eligen múltiplos de 7 para evitar fracciones."),
    duda("ds-usual", "¿Por qué sale sin resolver nada?", [
      paso("Leemos cada ecuación como un producto usual.", r`(1, 3, -1, 2) \cdot x = 0`),
      paso("Contamos dimensiones.", r`4 - 2 = 2`),
    ], "Los dos vectores de coeficientes ya forman la base."),
    duda("ds-gram", "¿Dónde se reparten los términos cruzados?", [
      paso("Tomamos la mitad de cada coeficiente.", r`2x_1x_2 \to g_{12} = g_{21} = 1`),
      paso("Hacemos lo mismo con el otro.", r`2x_1x_3 \to g_{13} = g_{31} = 1`),
    ], "El resto fuera de la diagonal es 0."),
    duda("ds-filas", "¿Cómo sale (4, 2, 13, 0)?", [
      paso("Combinamos las filas de G con los números del vector.", r`-8(1,1,1,0) + 5(1,2,0,0) + 7(1,0,3,0)`),
      paso("Sumamos por columnas.", r`(4,\ 2,\ 13,\ 0)`),
    ], "Con el otro vector se hace igual."),
    duda("ds-ecuaciones", "¿Ya no valen los coeficientes de antes?", [
      paso("Escribimos la condición con G.", r`u^t G\, x = 0`),
      paso("Vemos que ahora la fila lleva G.", r`u^t G \ne u^t`),
    ], "Con otro producto escalar, el suplemento es otro."),
    duda("ds-despejar", "¿Cómo se despeja?", [
      paso("Sumamos las dos ecuaciones.", r`-7x_2 + 14x_3 + 14x_4 = 0 \Rightarrow x_2 = 2x_3 + 2x_4`),
      paso("Sustituimos en la primera.", r`4x_1 + 17x_3 + 4x_4 = 0`),
    ], "De ahí sale x₁."),
    duda("ds-valores", "¿Qué valores se dan?", [
      paso("Tomamos x₃ = 4 y x₄ = 0.", r`(-17, 8, 4, 0)`),
      paso("Tomamos x₃ = 0 y x₄ = 1.", r`(-1, 2, 0, 1)`),
    ], "El 4 evita la fracción."),
  ]),
  ejercicio(22, "gram-libre", [
    duda("gl-cuadrado", "¿Qué da cada norma?", [
      paso("Elevamos al cuadrado la primera.", r`(\sqrt 2)^2 = 2`),
      paso("Elevamos la segunda.", r`(\sqrt 3)^2 = 3`),
    ], "Son dos números de la diagonal de G."),
    duda("gl-base", "¿Cómo sale la base de U?", [
      paso("Despejamos la tercera coordenada.", r`x_3 = -x_1 - x_2`),
      paso("Damos valores.", r`(1, 0, -1),\quad (0, 1, -1)`),
    ], "Son e₁ − e₃ y e₂ − e₃."),
    duda("gl-ortogonal", "¿Cómo se desarrolla?", [
      paso("Repartimos el producto.", r`e_1 \cdot e_1 - e_3 \cdot e_1 = 0`),
      paso("Sustituimos el cuadrado de e₁.", r`e_1 \cdot e_3 = 2`),
    ], "La segunda dice que e₁ · e₂ es igual que e₁ · e₃."),
    duda("gl-proyeccion", "¿De dónde sale el numerador?", [
      paso("Repartimos el producto por e₂.", r`e_1 \cdot e_2 + e_2 \cdot e_2 + e_3 \cdot e_2`),
      paso("Sustituimos e igualamos.", r`5 + e_2 \cdot e_3 = 9`),
    ], "El coeficiente de la proyección tiene que ser 3."),
    duda("gl-menores", "¿Por qué falta un dato?", [
      paso("Contamos los números de una matriz simétrica de orden 3.", r`3 + 3 = 6`),
      paso("Contamos los que dan las condiciones.", r`2 + 2 + 1 = 5`),
    ], "Queda uno libre: el cuadrado de e₃."),
    duda("gl-determinante", "¿Cómo sale el determinante?", [
      paso("Restamos la primera fila a las otras dos.", r`\begin{vmatrix} 2 & 2 & 2 \\ 0 & 1 & 2 \\ 0 & 2 & t - 2 \end{vmatrix}`),
      paso("Desarrollamos por la primera columna.", r`2(t - 2 - 4) = 2t - 12`),
    ], "Los otros dos menores ya son positivos."),
  ]),
  ejercicio(23, "proyeccion-r4", [
    duda("p4-plantear", "¿Por qué no usamos la fórmula de la proyección?", [
      paso("Comprobamos si la base de U es ortogonal.", r`v_1 \cdot v_2 = 6 \ne 0`),
      paso("Planteamos un sistema en su lugar.", r`w = v - a\,v_1 - b\,v_2`),
    ], "La fórmula directa necesita una base ortogonal."),
    duda("p4-productos", "¿Cómo sale v · v₁ = 12?", [
      paso("Multiplicamos componente a componente.", r`2 \cdot 2 + 3 \cdot 1 + (-1)(-1) + 4 \cdot 1`),
      paso("Sumamos.", r`4 + 3 + 1 + 4 = 12`),
    ], "Los demás se calculan igual."),
    duda("p4-sistema", "¿De dónde salen las dos ecuaciones?", [
      paso("Multiplicamos la igualdad por v₁.", r`v \cdot v_1 = a\,v_1 \cdot v_1 + b\,v_2 \cdot v_1 + 0`),
      paso("Sustituimos los números.", r`12 = 7a + 6b`),
    ], "El término de w desaparece por ser ortogonal."),
    duda("p4-resolver", "¿Cómo se resuelve?", [
      paso("Calculamos el determinante.", r`7 \cdot 11 - 6 \cdot 6 = 41`),
      paso("Aplicamos Cramer.", r`a = \frac{132 - 48}{41},\quad b = \frac{56 - 72}{41}`),
    ], "Salen 84/41 y −16/41."),
    duda("p4-comprobar", "¿Cómo se comprueba w?", [
      paso("Multiplicamos por v₁, sin el 1/41.", r`-76 + 55 - 59 + 80 = 0`),
      paso("Multiplicamos por v₂.", r`-114 + 55 + 59 + 0 = 0`),
    ], "Es ortogonal a los dos generadores de U."),
  ]),
  ejercicio(24, "cuadrado-parametro", [
    duda("cu-positivo", "¿Por qué empezamos por ahí?", [
      paso("Calculamos el cuadrado de un vector de la base.", r`q(0, 1, 0, 0) = a`),
      paso("Exigimos que sea positivo.", r`a > 0`),
    ], "Así ya se puede dividir entre a."),
    duda("cu-x", "¿De dónde sale 3/2?", [
      paso("Desarrollamos el cuadrado.", r`2\left(x + \frac{z}{2}\right)^2 = 2x^2 + 2xz + \frac{z^2}{2}`),
      paso("Restamos al término de z.", r`2 - \frac{1}{2} = \frac{3}{2}`),
    ], "Es positivo para cualquier a."),
    duda("cu-y", "¿Y a − 1/a?", [
      paso("Desarrollamos el cuadrado.", r`a\left(y + \frac{t}{a}\right)^2 = ay^2 + 2yt + \frac{t^2}{a}`),
      paso("Restamos al término de t.", r`a - \frac{1}{a}`),
    ], "Es el coeficiente que puede fallar."),
    duda("cu-condicion", "¿Por qué no vale a menor que −1?", [
      paso("Resolvemos el numerador.", r`a^2 > 1 \Rightarrow a > 1\ \text{o}\ a < -1`),
      paso("Juntamos con la primera condición.", r`a > 0`),
    ], "Solo queda a > 1."),
    duda("cu-despejar", "¿Cómo se despeja y?", [
      paso("Ponemos un nombre nuevo al paréntesis.", r`\hat y = y + \frac{t}{a}`),
      paso("Despejamos la antigua.", r`y = \hat y - \frac{\hat t}{a}`),
    ], "Con x se hace igual."),
    duda("cu-base", "¿Cómo se lee el cuarto vector?", [
      paso("Damos a la cuarta coordenada nueva el valor 1 y a las demás, 0.", r`\hat t = 1`),
      paso("Calculamos las antiguas.", r`\left(0, -\frac{1}{a}, 0, 1\right)`),
    ], "Los otros tres salen igual."),
  ]),
];
