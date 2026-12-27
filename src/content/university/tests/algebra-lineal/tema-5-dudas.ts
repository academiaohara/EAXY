import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 5. Diagonalización: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_5: TestDoubts = {
  "a5-es-propio": [
    { at: 1, doubts: [duda("a5-ep-multiplo", "¿Por qué tiene que salir un múltiplo?", [
      { say: "Recordamos que A no puede sacar al vector de su recta.", tex: r`Av \in \langle v \rangle` },
      { say: "Escribimos los vectores de esa recta.", tex: r`\lambda v` },
    ], "El número λ dice cuánto se estira.")] },
    { at: 2, doubts: [duda("a5-ep-cuenta", "¿Cómo se multiplica A por (1, 1)?", [
      { say: "Multiplicamos la primera fila.", tex: r`2 \cdot 1 + 1 \cdot 1 = 3` },
      { say: "Multiplicamos la segunda.", tex: r`0 \cdot 1 + 3 \cdot 1 = 3` },
    ], "Sale (3, 3), que es el triple de (1, 1).")] },
  ],
  "a5-suma-vf": [
    { at: 1, doubts: [duda("a5-sv-datos", "¿Por qué T(u) es λu y T(v) es λv?", [
      { say: "Usamos la definición de vector propio con u.", tex: r`T(u) = \lambda u` },
      { say: "La usamos con v, que tiene el mismo valor propio.", tex: r`T(v) = \lambda v` },
    ], "Es lo que dice el enunciado.")] },
    { at: 2, doubts: [duda("a5-sv-nula", "¿Por qué importa que la suma no sea nula?", [
      { say: "Recordamos que el vector nulo no cuenta como propio.", tex: r`v \ne 0` },
      { say: "Vemos que si la suma fuera nula, uno sería el opuesto del otro.", tex: r`u + v = 0 \Rightarrow v = -u` },
    ], "Al ser independientes, eso no pasa.")] },
  ],
  "a5-polinomio": [
    { at: 1, doubts: [duda("a5-po-formula", "¿De dónde sale ese polinomio?", [
      { say: "Restamos λ en la diagonal y calculamos el determinante.", tex: r`(3 - \lambda)(4 - \lambda) - 2` },
      { say: "Quitamos paréntesis y agrupamos.", tex: r`\lambda^2 - 7\lambda + 10` },
    ], "En orden 2 siempre salen la traza y el determinante.")] },
    { at: 2, doubts: [duda("a5-po-raices", "¿Y si no vemos los dos números?", [
      { say: "Aplicamos la fórmula de segundo grado.", tex: r`\lambda = \frac{7 \pm \sqrt{49 - 40}}{2}` },
      { say: "Sumamos y restamos.", tex: r`\frac{7 + 3}{2} = 5,\quad \frac{7 - 3}{2} = 2` },
    ], "Salen los mismos: 2 y 5.")] },
  ],
  "a5-singular-vf": [
    { at: 1, doubts: [duda("a5-si-anular", "¿Por qué los valores propios anulan ese determinante?", [
      { say: "Pasamos todo a un lado en la definición.", tex: r`(A - \lambda I)v = 0` },
      { say: "Pedimos que haya solución no nula.", tex: r`|A - \lambda I| = 0` },
    ], "Un sistema homogéneo solo la tiene si su determinante es 0.")] },
    { at: 2, doubts: [duda("a5-si-cero", "¿Por qué p(0) es el determinante de A?", [
      { say: "Sustituimos λ por 0.", tex: r`A - 0 \cdot I = A` },
      { say: "Calculamos el determinante.", tex: r`p(0) = |A|` },
    ], "Es el término independiente del polinomio.")] },
  ],
  "a5-dimension": [
    { at: 1, doubts: [duda("a5-di-restar", "¿Por qué solo cambia la diagonal?", [
      { say: "Escribimos 2I: solo tiene números en la diagonal.", tex: r`2I = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2 \end{pmatrix}` },
      { say: "Restamos en la diagonal.", tex: r`2 - 2 = 0,\quad 2 - 2 = 0,\quad 5 - 2 = 3` },
    ], "El resto de la matriz queda igual.")] },
    { at: 2, doubts: [duda("a5-di-rango", "¿Por qué la dimensión es 3 menos el rango?", [
      { say: "Escribimos el sistema: solo queda una ecuación.", tex: r`z = 0` },
      { say: "Contamos las incógnitas que quedan libres.", tex: r`(x, y, 0)` },
    ], "Dos parámetros: dimensión 2.")] },
  ],
  "a5-tope-vf": [
    { at: 1, doubts: [duda("a5-to-minimo", "¿Por qué no puede ser 0?", [
      { say: "Usamos que λ anula el determinante.", tex: r`|A - \lambda I| = 0` },
      { say: "Concluimos que el sistema tiene solución no nula.", tex: r`(A - \lambda I)v = 0,\quad v \ne 0` },
    ], "Hay al menos un vector propio.")] },
    { at: 2, doubts: [duda("a5-to-ejemplo", "¿Puede salir menos de 3?", [
      { say: "Tomamos una triangular con el 2 repetido y unos encima.", tex: r`A = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}` },
      { say: "Calculamos la dimensión.", tex: r`\dim S(2) = 3 - 2 = 1` },
    ], "Con 2 triple, la dimensión es solo 1.")] },
  ],
  "a5-criterio": [
    { at: 1, doubts: [duda("a5-cr-triangular", "¿Por qué el valor propio está en la diagonal?", [
      { say: "Restamos λ: la matriz sigue siendo triangular.", tex: r`\begin{pmatrix} 4 - \lambda & 1 \\ 0 & 4 - \lambda \end{pmatrix}` },
      { say: "Multiplicamos la diagonal.", tex: r`(4 - \lambda)^2` },
    ], "Se anula solo en 4, dos veces.")] },
    { at: 2, doubts: [duda("a5-cr-falta", "¿Por qué dimensión 1 no basta?", [
      { say: "Contamos los vectores que necesita una base del plano.", tex: r`2` },
      { say: "Contamos los vectores propios independientes que hay.", tex: r`S(4) = \langle (1, 0) \rangle` },
    ], "Falta uno: no hay base de vectores propios.")] },
  ],
  "a5-criterio-vf": [
    { at: 1, doubts: [duda("a5-cv-uno", "¿Por qué cada valor da al menos un vector?", [
      { say: "Recordamos que anula el determinante.", tex: r`|A - \lambda_i I| = 0` },
      { say: "Por eso encontramos una solución no nula.", tex: r`(A - \lambda_i I)v_i = 0` },
    ], "Esa solución es el vector propio.")] },
    { at: 2, doubts: [duda("a5-cv-libres", "¿Por qué son independientes?", [
      { say: "Tomamos dos vectores propios y suponemos que son proporcionales.", tex: r`v_2 = k\,v_1` },
      { say: "Aplicamos A: tendrían el mismo valor propio.", tex: r`A v_2 = k\lambda_1 v_1 = \lambda_1 v_2` },
    ], "Con valores distintos no puede ser. Con tres vectores se razona igual.")] },
  ],
  "a5-pyd": [
    { at: 1, doubts: [duda("a5-py-orden", "¿Por qué tiene que ser el mismo orden?", [
      { say: "Multiplicamos A por la columna j de P.", tex: r`A p_j = \lambda_j p_j` },
      { say: "Comparamos con la columna j de PD.", tex: r`PD \to \lambda_j p_j` },
    ], "El valor del sitio j multiplica a la columna j.")] },
    { at: 2, doubts: [duda("a5-py-columnas", "¿Por qué van en columnas?", [
      { say: "Recordamos que P pasa de coordenadas nuevas a antiguas.", tex: r`X = P X'` },
      { say: "Ponemos el primer vector nuevo y sale la primera columna.", tex: r`P(1, 0)^t = (3, 4)^t` },
    ], "Cada vector propio ocupa una columna.")] },
  ],
  "a5-potencia": [
    { at: 1, doubts: [duda("a5-pt-medio", "¿Por qué desaparecen los del medio?", [
      { say: "Multiplicamos una matriz por su inversa.", tex: r`P^{-1}P = I` },
      { say: "Usamos que la identidad no cambia nada.", tex: r`D\,I\,D = D^2` },
    ], "Solo quedan el primero y el último.")] },
    { at: 2, doubts: [duda("a5-pt-diagonal", "¿Por qué ayuda que D sea diagonal?", [
      { say: "Elevamos cada número de la diagonal.", tex: r`D^{10} = \begin{pmatrix} \lambda_1^{10} & 0 \\ 0 & \lambda_2^{10} \end{pmatrix}` },
      { say: "Multiplicamos después solo dos veces.", tex: r`P \cdot D^{10} \cdot P^{-1}` },
    ], "Nos ahorramos nueve productos de matrices.")] },
  ],
  "a5-cuerpo": [
    { at: 1, doubts: [duda("a5-cu-giro", "¿Por qué no hay valores propios reales?", [
      { say: "Buscamos un número real con ese cuadrado.", tex: r`\lambda^2 = -1` },
      { say: "Miramos el dibujo: A gira 90° todos los vectores.", tex: r`A(1, 0)^t = (0, 1)^t` },
    ], "Ningún vector real se queda en su recta.")] },
    { at: 2, doubts: [duda("a5-cu-dos", "¿Por qué bastan dos valores distintos?", [
      { say: "Tomamos un vector propio de cada uno.", tex: r`(1, -i),\quad (1, i)` },
      { say: "Vemos que son independientes.", tex: r`\begin{vmatrix} 1 & 1 \\ -i & i \end{vmatrix} = 2i \ne 0` },
    ], "Forman una base de vectores propios.")] },
  ],
  "a5-conjugado": [
    { at: 1, doubts: [duda("a5-co-real", "¿Qué cambia si A no es real?", [
      { say: "Conjugamos también la matriz.", tex: r`\bar{A}\bar{v} = \bar{\lambda}\bar{v}` },
      { say: "Notamos que solo es la misma matriz si A es real.", tex: r`\bar{A} = A` },
    ], "El truco solo vale con matrices reales.")] },
    { at: 2, doubts: [duda("a5-co-componentes", "¿Por qué el 1 no cambia?", [
      { say: "Conjugamos cada componente.", tex: r`\bar{1} = 1` },
      { say: "Cambiamos el signo de la parte imaginaria en la otra.", tex: r`2 - i \to 2 + i` },
    ], "Un número real es su propio conjugado.")] },
  ],
  "a5-solucion": [
    { at: 1, doubts: [duda("a5-so-exponencial", "¿Por qué el valor propio va en el exponente?", [
      { say: "Derivamos la exponencial por el vector.", tex: r`(e^{2x}v)' = 2e^{2x}v` },
      { say: "La comparamos con A por ella.", tex: r`A(e^{2x}v) = 2e^{2x}v` },
    ], "Coinciden porque v es propio de valor 2.")] },
    { at: 2, doubts: [duda("a5-so-fila", "¿Cómo leemos la segunda fila?", [
      { say: "Tomamos la segunda componente de cada vector.", tex: r`1,\quad -2` },
      { say: "Las multiplicamos por su constante y su exponencial.", tex: r`1 \cdot C_1 e^{2x},\quad -2 \cdot C_2 e^{-x}` },
    ], "La suma de las dos es y₂.")] },
  ],
  "a5-inicial": [
    { at: 1, doubts: [duda("a5-in-igualar", "¿De dónde salen las dos ecuaciones?", [
      { say: "Ponemos x = 0 en la solución.", tex: r`C_1(1, 1) + C_2(1, -1)` },
      { say: "Igualamos a (5, 1) cada componente.", tex: r`C_1 + C_2 = 5,\quad C_1 - C_2 = 1` },
    ], "Una ecuación por componente.")] },
    { at: 2, doubts: [duda("a5-in-segunda", "¿Cómo sale la segunda constante?", [
      { say: "Sustituimos la primera en una de las ecuaciones.", tex: r`3 + C_2 = 5` },
      { say: "Despejamos.", tex: r`C_2 = 2` },
    ], "Comprobamos con la otra: 3 − 2 = 1.")] },
  ],
  "a5-forma": [
    { at: 1, doubts: [duda("a5-fo-euler", "¿Cómo se separa la exponencial?", [
      { say: "Partimos el exponente en dos.", tex: r`e^{-x + 3ix} = e^{-x}\,e^{3ix}` },
      { say: "Aplicamos la fórmula de Euler a la segunda parte.", tex: r`e^{3ix} = \cos 3x + i\operatorname{sen} 3x` },
    ], "La parte real no pasa por Euler.")] },
    { at: 2, doubts: [duda("a5-fo-reales", "¿Por qué las partes son soluciones?", [
      { say: "Escribimos la solución compleja con sus dos partes.", tex: r`(Y_1 + iY_2)' = A(Y_1 + iY_2)` },
      { say: "Igualamos lo real con lo real y lo imaginario con lo imaginario.", tex: r`Y_1' = AY_1,\quad Y_2' = AY_2` },
    ], "Vale porque A es real.")] },
  ],
  "a5-partes": [
    { at: 1, doubts: [duda("a5-pa-menos", "¿De dónde sale el menos del seno?", [
      { say: "Multiplicamos la segunda componente.", tex: r`i(\cos x + i\operatorname{sen} x) = i\cos x + i^2\operatorname{sen} x` },
      { say: "Usamos que i al cuadrado es −1.", tex: r`i\cos x - \operatorname{sen} x` },
    ], "El seno pasa a la parte real con signo menos.")] },
    { at: 2, doubts: [duda("a5-pa-otra", "¿Cuál es la otra solución?", [
      { say: "Tomamos lo que va con i en cada componente.", tex: r`\operatorname{sen} x,\quad \cos x` },
      { say: "Las juntamos en un vector.", tex: r`Y_2 = (\operatorname{sen} x,\ \cos x)` },
    ], "Con las dos se forma la solución general.")] },
  ],
};
