import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Álgebra Lineal: dudas de alumno de cada ejercicio del cuaderno `alg5-ejercicios` (Tema 5,
 * Diagonalización; `ejercicios/uni-alg/DiagonalizacionEjercicios.tsx`, con los de examen detrás). Una duda por paso, en
 * orden: la primera va al paso 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Álgebra Lineal";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `ualg5-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, doubts: Doubt[]): ExerciseDoubts => ({
  id: `alg5-${slug}`,
  setId: "alg5-ejercicios",
  index,
  course: COURSE,
  sections: doubts.map((doubt, k) => ({ at: k + 1, doubts: [doubt] })),
});

export const DUDAS_UNI_ALG5: ExerciseDoubts[] = [
  // ── Propios ────────────────────────────────────────────────────────────
  ejercicio(0, "cuales-propios", [
    duda("cp-doble", "¿Cómo sabemos que el valor propio es 2?", [
      paso("Buscamos el número que multiplica a u para dar Au.", r`(2, 2) = \lambda(1, 1)`),
      paso("Igualamos cualquiera de las componentes.", r`2 = \lambda \cdot 1`),
    ], "Las dos componentes dan el mismo número: 2."),
    duda("cp-no", "¿Por qué v no es propio?", [
      paso("Escribimos los múltiplos de v.", r`\lambda(1, 0) = (\lambda, 0)`),
      paso("Los comparamos con Av: la segunda componente tendría que ser 0.", r`(4, 1)`),
    ], "No hay ningún número que sirva: Av cambia de dirección."),
    duda("cp-triple", "¿Cómo comprobamos que (6, 3) es múltiplo de (2, 1)?", [
      paso("Dividimos componente a componente.", r`\frac{6}{2} = 3,\quad \frac{3}{1} = 3`),
      paso("Vemos que los dos cocientes coinciden.", r`(6, 3) = 3(2, 1)`),
    ], "Ese cociente común es el valor propio."),
  ]),
  ejercicio(1, "traza-determinante", [
    duda("td-formula", "¿De dónde sale el polinomio con la traza y el determinante?", [
      paso("Desarrollamos el determinante de orden 2 con letras.", r`(a - \lambda)(d - \lambda) - bc`),
      paso("Agrupamos las potencias de λ.", r`\lambda^2 - (a + d)\lambda + (ad - bc)`),
    ], "El coeficiente de λ es la traza cambiada de signo y el término suelto, el determinante."),
    duda("td-raices", "¿Cómo salen 3 y 4?", [
      paso("Calculamos la raíz del discriminante.", r`\sqrt{49 - 48} = 1`),
      paso("Sumamos y restamos.", r`\frac{7 + 1}{2} = 4,\quad \frac{7 - 1}{2} = 3`),
    ], "Suman 7 y multiplican 12, como la traza y el determinante."),
    duda("td-s3", "¿Por qué basta la primera fila?", [
      paso("Restamos 3 en la diagonal.", r`A - 3I = \begin{pmatrix} 2 & 2 \\ -1 & -1 \end{pmatrix}`),
      paso("Vemos que las dos filas son proporcionales.", r`2x + 2y = 0 \Rightarrow y = -x`),
    ], "Las dos dan la misma ecuación."),
    duda("td-s4", "¿Cómo sacamos (2, −1)?", [
      paso("Restamos 4 en la diagonal.", r`A - 4I = \begin{pmatrix} 1 & 2 \\ -1 & -2 \end{pmatrix}`),
      paso("Despejamos x y damos a y el valor −1.", r`x = -2y = 2`),
    ], "Cualquier múltiplo no nulo de (2, −1) también vale."),
  ]),
  ejercicio(2, "subespacios-r3", [
    duda("s3-fila", "¿Por qué desarrollamos por la primera fila?", [
      paso("Miramos la fila en A − λI.", r`(3 - \lambda,\ 0,\ 0)`),
      paso("Nos quedamos con un solo menor de orden 2.", r`(3 - \lambda)\begin{vmatrix} 2 - \lambda & 1 \\ 1 & 2 - \lambda \end{vmatrix}`),
    ], "Los ceros ahorran dos menores."),
    duda("s3-factorizar", "¿Cómo salen los factores?", [
      paso("Aplicamos la diferencia de cuadrados.", r`(2 - \lambda)^2 - 1 = (2 - \lambda - 1)(2 - \lambda + 1)`),
      paso("Simplificamos los dos paréntesis.", r`(1 - \lambda)(3 - \lambda)`),
    ], "El factor 3 − λ sale dos veces: 3 es doble."),
    duda("s3-una", "¿Por qué queda una sola ecuación?", [
      paso("Comparamos las filas segunda y tercera.", r`(-1, 1, -1) = -(1, -1, 1)`),
      paso("Contamos las filas independientes.", r`\operatorname{rg}(A - 3I) = 1`),
    ], "La primera fila es nula y la tercera repite la segunda."),
    duda("s3-base", "¿Cómo sacamos los dos vectores?", [
      paso("Despejamos y, y dejamos x y z como parámetros.", r`y = x + z`),
      paso("Separamos los parámetros.", r`(x,\ x + z,\ z) = x(1, 1, 0) + z(0, 1, 1)`),
    ], "Dos parámetros, dos vectores: dimensión 2."),
    duda("s3-s1", "¿Cómo resolvemos el sistema del 1?", [
      paso("Restamos 1 en la diagonal.", r`A - I = \begin{pmatrix} 2 & 0 & 0 \\ 1 & 1 & 1 \\ -1 & 1 & 1 \end{pmatrix}`),
      paso("Usamos la primera fila en las otras dos.", r`x = 0,\quad y + z = 0`),
    ], "Con y = 1 sale (0, 1, −1)."),
  ]),
  ejercicio(3, "se-parecen", [
    duda("sp-diagonal", "¿Por qué los valores propios se leen en la diagonal?", [
      paso("Restamos λ en la diagonal: la matriz sigue siendo triangular.", r`\begin{pmatrix} 2 - \lambda & 1 \\ 0 & 2 - \lambda \end{pmatrix}`),
      paso("Multiplicamos la diagonal para hallar el determinante.", r`(2 - \lambda)^2`),
    ], "En una triangular, los valores propios son los de la diagonal."),
    duda("sp-dimension", "¿Por qué no basta con un vector propio?", [
      paso("Recordamos que hace falta una base de vectores propios.", r`\dim \mathbb{R}^2 = 2`),
      paso("Resolvemos el sistema: y tiene que ser 0.", r`S(2) = \langle (1, 0) \rangle`),
    ], "Solo hay una dirección propia: no se llega a base."),
    duda("sp-distintos", "¿Por qué con dos distintos ya vale?", [
      paso("Recordamos que cada valor propio tiene al menos un vector propio.", r`\dim S(2) = 1,\ \dim S(3) = 1`),
      paso("Usamos que los de valores distintos son independientes.", r`1 + 1 = 2`),
    ], "Los dos juntos forman una base."),
  ]),
  ejercicio(4, "parametro", [
    duda("pa-columna", "¿Por qué desarrollamos por la segunda columna?", [
      paso("Miramos la columna en A − λI.", r`(0,\ a - \lambda,\ 0)`),
      paso("Nos quedamos con su único menor, que lleva signo +.", r`(-1)^{2+2} = 1`),
    ], "El factor a − λ sale directamente."),
    duda("pa-menor", "¿Cómo calculamos el determinante del menor?", [
      paso("Multiplicamos en cruz con λ = 0.", r`(2a - 1)(2 - a) - (2a - 2)(1 - a)`),
      paso("Quitamos paréntesis y simplificamos.", r`-2a^2 + 5a - 2 + 2a^2 - 4a + 2 = a`),
      paso("Buscamos dos números que sumen a + 1 y multipliquen a.", r`1,\quad a`),
    ], "Las raíces son 1 y a."),
    duda("pa-doble", "¿Por qué solo miramos el valor a?", [
      paso("Notamos que el 1 es simple si a no es 1.", r`\dim S(1) = 1`),
      paso("Sacamos factor común en las filas del otro.", r`(a - 1)(1, 0, 2),\quad (1 - a)(1, 0, 2)`),
    ], "Un valor simple siempre cumple; el doble hay que comprobarlo."),
    duda("pa-dim", "¿Por qué la dimensión es 2?", [
      paso("Contamos las ecuaciones independientes.", r`\operatorname{rg}(A - aI) = 1`),
      paso("Restamos a las incógnitas.", r`3 - 1 = 2`),
    ], "Coincide con la multiplicidad de a."),
    duda("pa-uno", "¿Por qué tratamos a = 1 aparte?", [
      paso("Sustituimos en el polinomio: las dos raíces se juntan.", r`p(\lambda) = (1 - \lambda)^3`),
      paso("Calculamos la matriz del sistema.", r`A - I = \begin{pmatrix} 0 & 0 & 0 \\ 1 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}`),
    ], "Con el 1 triple harían falta tres vectores y solo hay dos."),
  ]),
  ejercicio(5, "potencia-2", [
    duda("p2-raices", "¿Cómo salen 3 y −1?", [
      paso("Calculamos la traza y el determinante.", r`1 + 1 = 2,\quad 1 - 4 = -3`),
      paso("Buscamos dos números que sumen 2 y multipliquen −3.", r`3,\quad -1`),
    ], "Son los valores propios."),
    duda("p2-subespacios", "¿Cómo hallamos los vectores propios?", [
      paso("Restamos 3 en la diagonal y resolvemos.", r`-2x + 2y = 0 \Rightarrow (1, 1)`),
      paso("Sumamos 1 en la diagonal y resolvemos.", r`2x + 2y = 0 \Rightarrow (1, -1)`),
    ], "Uno por cada valor propio."),
    duda("p2-inversa", "¿Cómo invertimos P?", [
      paso("Calculamos su determinante.", r`-1 - 1 = -2`),
      paso("Cambiamos la diagonal de sitio y los otros de signo, y dividimos.", r`\frac{1}{-2}\begin{pmatrix} -1 & -1 \\ -1 & 1 \end{pmatrix}`),
    ], "Sale la mitad de P."),
    duda("p2-potencia", "¿Por qué basta elevar la diagonal?", [
      paso("Multiplicamos A por sí misma.", r`PDP^{-1}\,PDP^{-1} = PD^2P^{-1}`),
      paso("Repetimos: los P del medio siempre se cancelan.", r`A^n = PD^nP^{-1}`),
    ], "Elevar una diagonal es elevar cada número."),
    duda("p2-producto", "¿Cómo comprobamos el resultado?", [
      paso("Sustituimos n = 1 en la diagonal.", r`\frac{3 + (-1)}{2} = 1`),
      paso("Sustituimos fuera de la diagonal.", r`\frac{3 - (-1)}{2} = 2`),
    ], "Recuperamos la matriz A."),
  ]),
  ejercicio(6, "desde-propios", [
    duda("dp-orden", "¿Por qué importa el orden?", [
      paso("Ponemos (1, 1) en la primera columna de P.", r`p_1 = (1, 1)`),
      paso("Ponemos su valor propio en el primer sitio de D.", r`\lambda_1 = 2`),
    ], "Cada columna de P va con el número de su mismo sitio en D."),
    duda("dp-inversa", "¿Cómo invertimos P?", [
      paso("Calculamos el determinante.", r`1 \cdot 2 - 1 \cdot 1 = 1`),
      paso("Cambiamos la diagonal de sitio y los otros de signo.", r`\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}`),
    ], "Como el determinante es 1, no hay que dividir."),
    duda("dp-pd", "¿Cómo sale PD tan rápido?", [
      paso("Multiplicamos cada columna de P por su valor propio.", r`2(1, 1) = (2, 2),\quad 3(1, 2) = (3, 6)`),
      paso("Las ponemos en columnas.", r`PD = \begin{pmatrix} 2 & 3 \\ 2 & 6 \end{pmatrix}`),
    ], "Una diagonal a la derecha multiplica columnas."),
    duda("dp-comprobar", "¿Hay otra forma de comprobarlo?", [
      paso("Multiplicamos A por el primer vector.", r`(1 + 1,\ -2 + 4) = (2, 2)`),
      paso("Hacemos lo mismo con el segundo.", r`(1 + 2,\ -2 + 8) = (3, 6)`),
    ], "Salen 2(1, 1) y 3(1, 2), como pedía el enunciado."),
  ]),
  ejercicio(7, "diagonalizar-c", [
    duda("dc-raices", "¿Por qué no hay raíces reales?", [
      paso("Calculamos el discriminante.", r`4 - 8 = -4`),
      paso("Sacamos la raíz en los complejos y dividimos entre 2.", r`\frac{2 \pm 2i}{2} = 1 \pm i`),
    ], "Un discriminante negativo da dos raíces conjugadas."),
    duda("dc-vector", "¿Cómo resolvemos −ix − y = 0?", [
      paso("Despejamos y.", r`y = -ix`),
      paso("Damos a x el valor 1.", r`(1, -i)`),
    ], "La segunda fila es la primera multiplicada por i, y no añade nada."),
    duda("dc-conjugar", "¿Por qué podemos conjugar el vector?", [
      paso("Conjugamos los dos lados de la igualdad.", r`\overline{Av} = \overline{\lambda v}`),
      paso("Usamos que A es real: no cambia al conjugar.", r`A\overline{v} = \overline{\lambda}\,\overline{v}`),
    ], "El conjugado de v es propio del conjugado de λ."),
    duda("dc-ps", "¿Por qué en los complejos sí es diagonalizable?", [
      paso("Contamos los valores propios: hay dos distintos.", r`1 + i,\quad 1 - i`),
      paso("Usamos el criterio en orden 2.", r`1 + 1 = 2`),
    ], "Dos valores distintos dan dos vectores independientes."),
  ]),
  ejercicio(8, "valor-inicial", [
    duda("vi-matriz", "¿Cómo se forma la matriz?", [
      paso("Tomamos los coeficientes de la primera ecuación como primera fila.", r`(4, -2)`),
      paso("Tomamos los de la segunda como segunda fila.", r`(1, 1)`),
    ], "Así Y′ es A por Y."),
    duda("vi-propios", "¿Cómo salen los vectores propios?", [
      paso("Restamos 2 en la diagonal y resolvemos.", r`2x - 2y = 0 \Rightarrow (1, 1)`),
      paso("Restamos 3 y resolvemos.", r`x - 2y = 0 \Rightarrow (2, 1)`),
    ], "Uno por cada valor propio."),
    duda("vi-general", "¿Por qué esas exponenciales son solución?", [
      paso("Derivamos la primera.", r`(e^{2x}v)' = 2e^{2x}v`),
      paso("La multiplicamos por A y usamos que v es propio.", r`A(e^{2x}v) = e^{2x}\,2v`),
    ], "Los dos lados coinciden, y sus combinaciones también son solución."),
    duda("vi-constantes", "¿Por qué desaparecen las exponenciales?", [
      paso("Ponemos x = 0.", r`e^0 = 1`),
      paso("Restamos las dos ecuaciones que quedan.", r`(C_1 + 2C_2) - (C_1 + C_2) = 3 - 2`),
    ], "Sale C₂ = 1 y, con ella, C₁ = 1."),
    duda("vi-comprobar", "¿Cómo comprobamos la solución?", [
      paso("Sustituimos x = 0 en las dos funciones.", r`1 + 2 = 3,\quad 1 + 1 = 2`),
      paso("Derivamos la segunda y la comparamos con y₁ + y₂.", r`2e^{2x} + 3e^{3x}`),
    ], "Se cumplen la condición inicial y la ecuación."),
  ]),
  ejercicio(9, "reales-complejos", [
    duda("rc-ab", "¿Quiénes son a y b?", [
      paso("Resolvemos la ecuación.", r`\frac{2 \pm \sqrt{4 - 20}}{2} = 1 \pm 2i`),
      paso("Leemos la parte real y la imaginaria.", r`a = 1,\quad b = 2`),
    ], "a va a la exponencial y b, al seno y al coseno."),
    duda("rc-vector", "¿Cómo sale (1, −i)?", [
      paso("Restamos 1 + 2i en la primera entrada.", r`1 - (1 + 2i) = -2i`),
      paso("Despejamos y con x = 1.", r`y = -ix = -i`),
    ], "El otro vector propio es su conjugado, y no hace falta."),
    duda("rc-separar", "¿Cómo separamos el vector?", [
      paso("Escribimos cada componente con sus dos partes.", r`1 = 1 + 0i,\quad -i = 0 - 1i`),
      paso("Juntamos las reales en p y las imaginarias en q.", r`p = (1, 0),\quad q = (0, -1)`),
    ], "q es un vector real: no lleva la i."),
    duda("rc-formulas", "¿Cuáles son las dos fórmulas?", [
      paso("Escribimos las dos, con los datos a, b, p y q.", r`e^{ax}(p\cos bx - q\operatorname{sen} bx),\quad e^{ax}(p\operatorname{sen} bx + q\cos bx)`),
      paso("Sustituimos en la primera.", r`(1, 0)\cos 2x - (0, -1)\operatorname{sen} 2x`),
    ], "Son la parte real y la parte imaginaria de la solución compleja."),
    duda("rc-combinar", "¿Por qué bastan dos soluciones?", [
      paso("Contamos las funciones desconocidas.", r`y_1,\ y_2`),
      paso("Usamos que el conjugado daría las mismas dos.", r`1 - 2i`),
    ], "Un sistema de orden 2 necesita dos soluciones independientes."),
  ]),

  // ── Exámenes y hoja ────────────────────────────────────────────────────
  ejercicio(10, "tres-casos", [
    duda("tc-dim", "¿Por qué restamos las ecuaciones a 4?", [
      paso("Contamos las incógnitas.", r`x,\ y,\ z,\ t`),
      paso("Restamos las ecuaciones independientes: son dos en cada caso.", r`4 - 2 = 2`),
    ], "Quedan dos parámetros: dimensión 2."),
    duda("tc-criterio", "¿Qué pide exactamente el criterio?", [
      paso("Comprobamos que las multiplicidades suman el orden.", r`2 + 2 = 4`),
      paso("Comparamos cada dimensión con su multiplicidad.", r`2 = 2,\quad 2 = 2`),
    ], "Se cumplen las dos condiciones."),
    duda("tc-sobra", "¿Cómo se ve que el tercero sobra?", [
      paso("Sumamos los dos primeros.", r`(1 + 2,\ 2 - 1,\ 1 - 3,\ 1 + 1)`),
      paso("Hacemos la cuenta.", r`(3, 1, -2, 2)`),
    ], "Es justo el tercer generador."),
    duda("tc-tres", "¿Por qué los otros tres son libres?", [
      paso("Miramos los dos primeros: no son proporcionales.", r`(1, 2, 1, 1),\ (2, -1, -3, 1)`),
      paso("Buscamos (0, 0, 0, 1) como combinación: las dos primeras componentes obligan a cero.", r`a + 2b = 0,\ 2a - b = 0 \Rightarrow a = b = 0`),
    ], "Son tres vectores libres, uno menos de los que hacen falta."),
    duda("tc-nucleo", "¿Por qué S(0) es el núcleo?", [
      paso("Escribimos la definición con λ = 0.", r`Av = 0 \cdot v = 0`),
      paso("Reconocemos la del núcleo.", r`S(0) = \ker A`),
    ], "Tiene dimensión 1 y el 0 es raíz doble."),
  ]),
  ejercicio(11, "imagenes-combinaciones", [
    duda("ic-otro", "¿Cómo se ve que u₁ − u₂ es propio?", [
      paso("Sacamos factor común −2 en su imagen.", r`-2u_1 + 2u_2 = -2(u_1 - u_2)`),
      paso("Comparamos con la definición.", r`T(v) = \lambda v,\quad \lambda = -2`),
    ], "Ya tenemos dos vectores propios de valor −2."),
    duda("ic-despejar", "¿Cómo despejamos las imágenes?", [
      paso("Restamos T(u₃) al segundo dato.", r`-2u_1 + 2u_2 + 2u_3 - (-2u_3)`),
      paso("Sumamos T(u₂) al primero.", r`-2u_1 + 2u_2 + (-2u_1 + 2u_2 + 4u_3)`),
    ], "Con T(u₃) ya están las tres."),
    duda("ic-columnas", "¿En qué base está esta matriz?", [
      paso("Leemos los coeficientes de T(u₁) en B.", r`(-4, 4, 4)`),
      paso("Los ponemos en la primera columna y seguimos con las otras.", r`(-2, 2, 4),\quad (0, 0, -2)`),
    ], "Es la matriz de T en la base B."),
    duda("ic-polinomio", "¿Cómo sale el factor de orden 2?", [
      paso("Calculamos la traza y el determinante del menor.", r`-4 + 2 = -2,\quad -8 + 8 = 0`),
      paso("Escribimos su polinomio y sacamos factor común.", r`\lambda^2 + 2\lambda = \lambda(\lambda + 2)`),
    ], "Con el factor de la tercera columna, −2 es doble."),
    duda("ic-dos", "¿Por qué no hay que resolver el sistema del −2?", [
      paso("Recordamos los dos vectores propios que ya teníamos.", r`u_1 - u_2,\quad u_3`),
      paso("Usamos que la dimensión no pasa de la multiplicidad.", r`2 \le \dim S(-2) \le 2`),
    ], "Los dos ya son una base de S(−2)."),
    duda("ic-cero", "¿Cómo resolvemos el sistema del 0?", [
      paso("Damos a x el valor 1 en la primera ecuación.", r`y = -2`),
      paso("Sustituimos en la segunda.", r`z = 2 - 4 = -2`),
    ], "Son coordenadas en B: el vector es u₁ − 2u₂ − 2u₃."),
    duda("ic-orden", "¿Podemos cambiar el orden de la base?", [
      paso("Ponemos los vectores propios en otro orden.", r`u_1 - 2u_2 - 2u_3,\ u_3,\ u_1 - u_2`),
      paso("Cambiamos igual los valores de la diagonal.", r`0,\ -2,\ -2`),
    ], "Vale cualquier orden si es el mismo en la base y en la diagonal."),
  ]),
  ejercicio(12, "segun-cuerpo", [
    duda("sc-aislar", "¿Por qué podemos restar los datos?", [
      paso("Usamos la linealidad.", r`f(v_1 + v_2) = f(v_1) + f(v_2)`),
      paso("Restamos la imagen de v₁.", r`-2v_1 + 2v_2 - 2v_2 = -2v_1`),
    ], "Queda la imagen de v₂ sola."),
    duda("sc-columnas", "¿Cómo se ponen las columnas?", [
      paso("Escribimos f(v₁) en coordenadas.", r`2v_2 \to (0, 2)`),
      paso("Escribimos f(v₂).", r`-2v_1 \to (-2, 0)`),
    ], "Son la primera y la segunda columna."),
    duda("sc-valores", "¿Cómo sale 2i?", [
      paso("Calculamos la traza y el determinante.", r`0,\quad 0 + 4 = 4`),
      paso("Despejamos λ.", r`\lambda^2 = -4 \Rightarrow \lambda = \pm 2i`),
    ], "Son dos números conjugados."),
    duda("sc-cuerpo", "¿Por qué depende del cuerpo?", [
      paso("Recordamos que los valores propios tienen que estar en K.", r`\lambda \in K`),
      paso("Miramos si 2i está en cada uno.", r`2i \notin \mathbb{R},\quad 2i \in \mathbb{C}`),
    ], "La misma matriz falla en los reales y vale en los complejos."),
    duda("sc-vectores", "¿Cómo sacamos el vector propio de 2i?", [
      paso("Restamos 2i en la diagonal y tomamos la primera fila.", r`-2ix - 2y = 0`),
      paso("Damos a x el valor 1.", r`y = -i`),
    ], "En la base B es v₁ − i v₂."),
  ]),
  ejercicio(13, "propio-dado", [
    duda("pd-separar", "¿Cómo separamos −1 + i?", [
      paso("Escribimos cada componente con sus dos partes.", r`1 = 1 + 0i,\quad -1 + i`),
      paso("Juntamos las reales y las imaginarias.", r`p = (1, -1),\quad q = (0, 1)`),
    ], "El vector es p + iq."),
    duda("pd-euler", "¿Cómo se usa la fórmula de Euler?", [
      paso("Separamos el exponente.", r`e^{(2 + 2i)x} = e^{2x}\,e^{2ix}`),
      paso("Aplicamos Euler a la segunda parte.", r`e^{2ix} = \cos 2x + i\operatorname{sen} 2x`),
    ], "La parte real del exponente queda fuera, como exponencial."),
    duda("pd-real", "¿Por qué el seno sale restando?", [
      paso("Multiplicamos las dos partes con i.", r`i\operatorname{sen} 2x \cdot iq = -q\operatorname{sen} 2x`),
      paso("Sumamos la otra parte real.", r`p\cos 2x - q\operatorname{sen} 2x`),
    ], "El menos viene de que i por i es −1."),
    duda("pd-imaginaria", "¿Cómo sale la segunda solución?", [
      paso("Tomamos los términos que llevan una sola i.", r`p\operatorname{sen} 2x + q\cos 2x`),
      paso("Sustituimos p y q.", r`(\operatorname{sen} 2x,\ -\operatorname{sen} 2x + \cos 2x)`),
    ], "La i no se escribe en la solución."),
    duda("pd-fundamental", "¿Por qué no usamos también 2 − 2i?", [
      paso("Conjugamos la solución compleja.", r`Y_1 - iY_2`),
      paso("Tomamos sus partes real e imaginaria.", r`Y_1,\quad -Y_2`),
    ], "Salen las mismas dos soluciones: con un valor del par basta."),
  ]),
  ejercicio(14, "fundamental-3", [
    duda("f3-fila", "¿Por qué sale (1 − λ)² + 4?", [
      paso("Quitamos la segunda fila y la segunda columna.", r`\begin{vmatrix} 1 - \lambda & 2 \\ -2 & 1 - \lambda \end{vmatrix}`),
      paso("Multiplicamos en cruz.", r`(1 - \lambda)^2 - 2 \cdot (-2)`),
    ], "El menos por menos deja + 4."),
    duda("f3-raices", "¿Cómo resolvemos (1 − λ)² = −4?", [
      paso("Sacamos la raíz en los complejos.", r`1 - \lambda = \pm 2i`),
      paso("Despejamos λ.", r`\lambda = 1 \pm 2i`),
    ], "Es un par conjugado, con a = 1 y b = 2."),
    duda("f3-vectores", "¿Cómo sale (1, 0, i)?", [
      paso("Restamos 1 + 2i en la diagonal y tomamos la primera fila.", r`-2ix + 2z = 0 \Rightarrow z = ix`),
      paso("Usamos la segunda fila.", r`(2 - 2i)y = 0 \Rightarrow y = 0`),
    ], "Con x = 1 queda (1, 0, i)."),
    duda("f3-partes", "¿Cómo sacamos Y₂ e Y₃?", [
      paso("Separamos el vector propio.", r`p = (1, 0, 0),\quad q = (0, 0, 1)`),
      paso("Aplicamos las fórmulas de la parte real y la imaginaria.", r`e^x(p\cos 2x - q\operatorname{sen} 2x),\quad e^x(p\operatorname{sen} 2x + q\cos 2x)`),
    ], "El valor real 3 da su propia exponencial."),
    duda("f3-general", "¿Por qué hacen falta tres soluciones?", [
      paso("Contamos las funciones desconocidas.", r`y_1,\ y_2,\ y_3`),
      paso("Contamos lo que da cada valor propio.", r`1 + 2 = 3`),
    ], "El valor real da una solución y el par conjugado, dos."),
  ]),
  ejercicio(15, "sin-matriz", [
    duda("sm-conjugado", "¿Por qué 2 + i también es valor propio?", [
      paso("Notamos que el polinomio de A tiene coeficientes reales.", r`p(\lambda) = 0`),
      paso("Recordamos que sus raíces complejas van por pares conjugados.", r`2 - i,\quad 2 + i`),
    ], "Con el 1 ya son tres, los de una matriz de orden 3."),
    duda("sm-signo", "¿Por qué el seno lleva un menos?", [
      paso("Leemos la parte imaginaria de λ.", r`b = -1`),
      paso("Usamos que el seno cambia de signo con el ángulo.", r`\operatorname{sen}(-x) = -\operatorname{sen} x`),
    ], "El coseno, en cambio, queda igual."),
    duda("sm-real", "¿Cómo sale la parte real?", [
      paso("Multiplicamos los términos con i entre sí.", r`-i\operatorname{sen} x \cdot iq = q\operatorname{sen} x`),
      paso("Sumamos el otro término real.", r`p\cos x + q\operatorname{sen} x`),
    ], "Con p = (0, −1, 1) y q = (1, 0, 0) sale Y₁."),
    duda("sm-imaginaria", "¿Y la parte imaginaria?", [
      paso("Tomamos los términos con una sola i.", r`q\cos x - p\operatorname{sen} x`),
      paso("Sustituimos p y q.", r`(\cos x,\ \operatorname{sen} x,\ -\operatorname{sen} x)`),
    ], "La exponencial sigue multiplicando por delante."),
    duda("sm-tercera", "¿De dónde sale la tercera solución?", [
      paso("Tomamos el valor propio real y su vector.", r`\lambda = 1,\quad (2, 1, 0)`),
      paso("Escribimos su exponencial.", r`e^{x}(2, 1, 0)`),
    ], "Con las otras dos forma el sistema fundamental."),
  ]),
  ejercicio(16, "suma-propios", [
    duda("su-datos", "¿Qué significa que sean del mismo valor propio?", [
      paso("Escribimos la definición para cada uno.", r`T(e_1) = \lambda e_1,\quad T(e_2) = \lambda e_2`),
      paso("Vemos que los dos están en el mismo subespacio.", r`e_1,\ e_2 \in S(\lambda)`),
    ], "Los dos se multiplican por el mismo número."),
    duda("su-dos", "¿Por qué no sale 2λ?", [
      paso("Sumamos las dos imágenes.", r`\lambda e_1 + \lambda e_2`),
      paso("Sacamos λ factor común: aparece una sola vez.", r`\lambda(e_1 + e_2)`),
    ], "Se suman los vectores, no los valores propios."),
    duda("su-contra", "¿Por qué la identidad sirve de contraejemplo?", [
      paso("Aplicamos la identidad: no cambia ningún vector.", r`I(v) = 1 \cdot v`),
      paso("Buscamos algún vector que vaya a su doble.", r`I(v) = 2v \Rightarrow v = 0`),
    ], "El 2 no es valor propio de I, así que la frase es falsa."),
  ]),
  ejercicio(17, "potencia-3", [
    duda("p3-polinomio", "¿Cómo sale el polinomio?", [
      paso("Sumamos las tres columnas en la primera y sacamos factor común.", r`(2 - \lambda)\begin{vmatrix} 1 & 1 & 1 \\ 1 & -\lambda & 1 \\ 1 & 1 & -\lambda \end{vmatrix}`),
      paso("Restamos la primera fila a las otras dos y queda triangular.", r`(2 - \lambda)(-\lambda - 1)(-\lambda - 1)`),
    ], "Los dos últimos factores son (λ + 1)²."),
    duda("p3-subespacios", "¿Cómo sale S(−1)?", [
      paso("Sumamos 1 en la diagonal: todas las filas quedan iguales.", r`x + y + z = 0`),
      paso("Despejamos z y separamos los parámetros.", r`x(1, 0, -1) + y(0, 1, -1)`),
    ], "Dos vectores para el valor doble: es diagonalizable."),
    duda("p3-inversa", "¿Cómo comprobamos la inversa?", [
      paso("Multiplicamos la primera fila por la primera columna de P.", r`\frac{1}{3}(1 + 1 + 1) = 1`),
      paso("La multiplicamos por la segunda columna.", r`\frac{1}{3}(1 + 0 - 1) = 0`),
    ], "Con las demás pasa igual: sale la identidad."),
    duda("p3-diagonal", "¿Por qué (−1) aparece dos veces?", [
      paso("Miramos las columnas segunda y tercera de P.", r`(1, 0, -1),\ (0, 1, -1)`),
      paso("Ponemos el valor propio de cada una.", r`-1,\ -1`),
    ], "Es doble, así que ocupa dos sitios de la diagonal."),
    duda("p3-dos", "¿Cómo comprobamos los dos valores?", [
      paso("Sustituimos n = 1 en el de la diagonal.", r`\frac{2 - 2}{3} = 0`),
      paso("Sustituimos en el otro.", r`\frac{2 + 1}{3} = 1`),
    ], "Recuperamos A: ceros en la diagonal y unos fuera."),
  ]),
  ejercicio(18, "tres-matrices", [
    duda("tm-a", "¿Por qué el rango de A − I es 1?", [
      paso("Restamos 1 en la diagonal.", r`A - I = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}`),
      paso("Contamos las filas no nulas.", r`1`),
    ], "La dimensión es 2, y el 1 es triple."),
    duda("tm-b", "¿Cómo sale λ² − λ − 1?", [
      paso("Quitamos la tercera fila y la tercera columna.", r`\begin{vmatrix} 1 - \lambda & 1 \\ 1 & -\lambda \end{vmatrix}`),
      paso("Multiplicamos en cruz.", r`-\lambda(1 - \lambda) - 1 = \lambda^2 - \lambda - 1`),
    ], "Se multiplica por el factor 1 − λ."),
    duda("tm-reales", "¿Por qué no hace falta calcular vectores propios?", [
      paso("Contamos los valores propios distintos.", r`1,\ \frac{1 + \sqrt{5}}{2},\ \frac{1 - \sqrt{5}}{2}`),
      paso("Usamos el criterio en orden 3.", r`1 + 1 + 1 = 3`),
    ], "Tres valores distintos en orden 3 ya bastan."),
    duda("tm-c", "¿Cómo despejamos λ en la matriz C?", [
      paso("Pasamos 1/9 al otro lado.", r`\left(-\frac{2\sqrt{2}}{3} - \lambda\right)^2 = -\frac{1}{9}`),
      paso("Sacamos la raíz en los complejos.", r`-\frac{2\sqrt{2}}{3} - \lambda = \pm \frac{1}{3}i`),
    ], "No hay valores propios reales: en los reales no es diagonalizable."),
  ]),
  ejercicio(19, "seis-por-seis", [
    duda("ss-traducir", "¿Qué valor propio aparece en Av = v?", [
      paso("Escribimos el 1 que no se ve.", r`Av = 1 \cdot v`),
      paso("Comparamos con la definición.", r`\lambda = 1`),
    ], "Los tres vectores estarían en S(1)."),
    duda("ss-tope", "¿Por qué no caben tres vectores libres?", [
      paso("Leemos la multiplicidad del 1 en el polinomio.", r`(1 - \lambda)^2`),
      paso("Usamos que la dimensión no la supera.", r`1 \le \dim S(1) \le 2`),
    ], "En dimensión 2, tres vectores siempre son ligados."),
    duda("ss-dimensiones", "¿Por qué ahora las dimensiones son exactas?", [
      paso("Recordamos que hace falta una base de seis vectores propios.", r`1 + 2 + 3 = 6`),
      paso("Vemos que, si alguna dimensión fuera menor, no llegaríamos a 6.", r`\dim S(\lambda_i) = \alpha_i`),
    ], "Cada dimensión tiene que ser igual a su multiplicidad."),
  ]),
  ejercicio(20, "polinomios", [
    duda("po-vuelta", "¿Cómo calculamos T(1)?", [
      paso("Escribimos 1 con los cuatro coeficientes.", r`a = b = c = 0,\quad d = 1`),
      paso("Sustituimos en la fórmula.", r`T(1) = 1 \cdot x^3`),
    ], "Los otros tres se hacen igual."),
    duda("po-columnas", "¿Por qué la primera columna acaba en 1?", [
      paso("Escribimos T(1) en la base 1, x, x², x³.", r`x^3 \to (0, 0, 0, 1)`),
      paso("La ponemos en la primera columna y seguimos en orden.", r`x^2 \to (0, 0, 1, 0)`),
    ], "Cada imagen, en su columna."),
    duda("po-cuadrado", "¿Por qué λ² tiene que ser 1?", [
      paso("Aplicamos T dos veces a un vector propio.", r`T(T(p)) = \lambda^2 p`),
      paso("Usamos que dar la vuelta dos veces lo deja igual.", r`\lambda^2 p = p`),
    ], "Los únicos números cuyo cuadrado es 1 son 1 y −1."),
    duda("po-iguales", "¿Cómo sale la base de S(1)?", [
      paso("Escribimos el polinomio con d = a y c = b.", r`ax^3 + bx^2 + bx + a`),
      paso("Separamos los parámetros.", r`a(1 + x^3) + b(x + x^2)`),
    ], "Son los polinomios que se leen igual en los dos sentidos."),
    duda("po-signo", "¿Y la de S(−1)?", [
      paso("Escribimos el polinomio con a = −d y b = −c.", r`-dx^3 - cx^2 + cx + d`),
      paso("Separamos los parámetros.", r`d(1 - x^3) + c(x - x^2)`),
    ], "Son los que cambian de signo al darles la vuelta."),
    duda("po-suma", "¿Por qué ya es diagonalizable?", [
      paso("Sumamos las dimensiones.", r`2 + 2 = 4`),
      paso("La comparamos con la del espacio.", r`\dim \mathbb{R}_3[x] = 4`),
    ], "Hay una base de vectores propios, que aquí son polinomios."),
  ]),
];
