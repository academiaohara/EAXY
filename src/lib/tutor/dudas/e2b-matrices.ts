import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Matrices: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-matrices` (`src/components/lesson/notebook/ejercicios/bach2/MatricesEjercicios.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_MATRICES: ExerciseDoubts[] = [
  /* 0 · Combinación de matrices: 2A − B → (−1 4 ; −1 −4). */
  {
    id: "e2b-matrices-combinacion",
    setId: "e2b-matrices",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "matrices-comb-se-pueden-sumar",
            question: "¿Se pueden sumar o restar dos matrices cualesquiera?",
            steps: [
              { say: "Miramos la dimensión de cada una: A y B tienen 2 filas y 2 columnas.", tex: String.raw`A,\ B \ \text{de } 2 \times 2` },
              {
                say: "Necesitamos que tengan la misma dimensión, para que cada elemento tenga pareja en la misma posición.",
                note: "Una 2 × 2 y una 2 × 3 no se pueden sumar: a la tercera columna le faltaría con quién operar.",
              },
            ],
            result: { say: "Solo sumamos o restamos matrices del mismo tamaño; aquí sí se puede." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "matrices-comb-2a-todos",
            question: "¿Por qué el 2 multiplica a todos los elementos y no solo a una fila?",
            steps: [
              { say: "Pensamos 2A como A + A: sumamos A consigo misma elemento a elemento.", tex: String.raw`A + A = \begin{pmatrix} 1 + 1 & 2 + 2 \\ 0 + 0 & -1 - 1 \end{pmatrix}` },
              { say: "Vemos que cada elemento queda duplicado.", tex: String.raw`= \begin{pmatrix} 2 & 4 \\ 0 & -2 \end{pmatrix}` },
              {
                say: "Concluimos que el número que multiplica a la matriz afecta a todas sus casillas.",
                note: "En los determinantes no pasa lo mismo: allí multiplicar una fila ya multiplica el resultado. No hay que mezclar las dos cosas.",
              },
            ],
            result: { say: "Multiplicar una matriz por un número es multiplicar cada uno de sus elementos.", tex: String.raw`2A = \begin{pmatrix} 2 & 4 \\ 0 & -2 \end{pmatrix}` },
          },
          {
            id: "matrices-comb-cero",
            question: "¿Por qué el 0 sigue siendo 0?",
            steps: [{ say: "Multiplicamos 2 por 0 y nos da 0: el cero no cambia.", tex: String.raw`2 \cdot 0 = 0` }],
            result: { say: "Las casillas con 0 se quedan en 0 al multiplicar por cualquier número." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "matrices-comb-misma-posicion",
            question: "¿Qué quiere decir «en la misma posición»?",
            steps: [
              { say: "Nombramos cada elemento por su fila y su columna: a₁₂ está en la fila 1, columna 2." },
              { say: "Restamos el de 2A menos el de B que ocupa el mismo sitio.", tex: String.raw`(2A - B)_{12} = 4 - 0 = 4` },
              { say: "Hacemos lo mismo con las cuatro casillas.", tex: String.raw`2 - 3 \qquad 4 - 0 \qquad 0 - 1 \qquad -2 - 2` },
            ],
            result: { say: "Cada casilla del resultado sale de restar las dos casillas que están en ese mismo lugar." },
          },
          {
            id: "matrices-comb-orden-resta",
            question: "¿Importa si hago B − 2A?",
            steps: [
              { say: "Calculamos B − 2A: cada resta cambia de signo.", tex: String.raw`B - 2A = \begin{pmatrix} 1 & -4 \\ 1 & 4 \end{pmatrix}` },
              { say: "Vemos que es la opuesta de lo que nos piden.", tex: String.raw`B - 2A = -(2A - B)` },
            ],
            result: { say: "Sí importa: la resta de matrices, como la de números, no es conmutativa." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "matrices-comb-menos-dos-menos-dos",
            question: "¿Por qué −2 − 2 da −4 y no 0?",
            steps: [
              { say: "Leemos la casilla: en 2A hay un −2 y en B hay un 2, y restamos.", tex: String.raw`-2 - 2` },
              { say: "Partimos de −2 y quitamos 2 más: nos alejamos del cero.", tex: String.raw`-2 - 2 = -4` },
            ],
            result: { say: "Restar un positivo a un negativo lo hace más negativo.", tex: String.raw`-2 - 2 = -4` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "matrices-comb-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [
              { say: "Le sumamos B al resultado: tenemos que volver a 2A.", tex: String.raw`\begin{pmatrix} -1 & 4 \\ -1 & -4 \end{pmatrix} + \begin{pmatrix} 3 & 0 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 2 & 4 \\ 0 & -2 \end{pmatrix}` },
              { say: "Vemos que sale justo el doble de A." },
            ],
            result: { say: "Si (2A − B) + B da 2A, la resta está bien hecha." },
          },
        ],
      },
    ],
  },

  /* 1 · El producto no conmuta: AB = (2 1 ; 4 3), BA = (3 4 ; 1 2). */
  {
    id: "e2b-matrices-no-conmuta",
    setId: "e2b-matrices",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "matrices-conm-cuando-se-multiplica",
            question: "¿Cuándo se pueden multiplicar dos matrices?",
            steps: [
              { say: "Comparamos las columnas de la primera con las filas de la segunda: tienen que coincidir.", tex: String.raw`(m \times n) \cdot (n \times p) = m \times p` },
              { say: "Aquí las dos son 2 × 2, así que podemos hacer AB y también BA." },
              {
                say: "Si no fueran cuadradas, a veces solo podríamos hacer uno de los dos productos; lo vemos con tamaños distintos.",
                note: "Una 2 × 3 por una 3 × 1 se puede; al revés, 3 × 1 por 2 × 3, no.",
              },
            ],
            result: { say: "Multiplicamos cuando el número de columnas de la primera es igual al de filas de la segunda." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "matrices-conm-por-que-fila-columna",
            question: "¿Por qué se multiplica fila por columna y no casilla por casilla?",
            steps: [
              { say: "Pensamos en una matriz como una máquina que transforma vectores, por ejemplo B.", tex: String.raw`B\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} y \\ x \end{pmatrix}` },
              { say: "Queremos que AB haga lo mismo que aplicar primero B y luego A." },
              {
                say: "Solo con fila por columna sale así: por eso definimos el producto de esta forma.",
                note: "Casilla por casilla también se puede calcular (se llama producto de Hadamard), pero no sirve para componer transformaciones ni para resolver sistemas.",
              },
            ],
            result: { say: "El producto fila por columna es el que encadena transformaciones y escribe sistemas como AX = B." },
          },
          {
            id: "matrices-conm-que-casilla",
            question: "¿Cómo sé qué fila y qué columna dan cada casilla?",
            steps: [
              { say: "Miramos la posición de la casilla del resultado: fila i, columna j." },
              { say: "Tomamos la fila i de la primera matriz y la columna j de la segunda.", tex: String.raw`(AB)_{ij} = \text{fila } i \text{ de } A \cdot \text{columna } j \text{ de } B` },
              { say: "Por ejemplo, para la casilla de abajo a la izquierda usamos la fila 2 de A y la columna 1 de B.", tex: String.raw`(AB)_{21} = 3 \cdot 0 + 4 \cdot 1 = 4` },
            ],
            result: { say: "La casilla (i, j) sale de la fila i de la izquierda por la columna j de la derecha." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "matrices-conm-resto-ab",
            question: "¿De dónde salen el 1 y el 3 de AB?",
            steps: [
              { say: "Hacemos fila 1 de A por columna 2 de B.", tex: String.raw`1 \cdot 1 + 2 \cdot 0 = 1` },
              { say: "Hacemos fila 2 de A por columna 2 de B.", tex: String.raw`3 \cdot 1 + 4 \cdot 0 = 3` },
            ],
            result: { say: "La segunda columna de AB usa la columna 2 de B, que es (1, 0).", tex: String.raw`AB = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}` },
          },
          {
            id: "matrices-conm-columnas-cambiadas",
            question: "¿Por qué AB es A con las columnas cambiadas?",
            steps: [
              { say: "Miramos la primera columna de B, (0, 1): elige la segunda columna de A.", tex: String.raw`A\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 4 \end{pmatrix}` },
              { say: "Hacemos lo mismo con la segunda columna de B, (1, 0): elige la primera de A.", tex: String.raw`A\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 1 \\ 3 \end{pmatrix}` },
            ],
            result: { say: "B por la derecha recoloca las columnas de A: por eso salen intercambiadas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "matrices-conm-calculo-ba",
            question: "¿Cómo sale BA?",
            steps: [
              { say: "Hacemos fila 1 de B, (0, 1), por cada columna de A.", tex: String.raw`0 \cdot 1 + 1 \cdot 3 = 3 \qquad 0 \cdot 2 + 1 \cdot 4 = 4` },
              { say: "Hacemos fila 2 de B, (1, 0), por cada columna de A.", tex: String.raw`1 \cdot 1 + 0 \cdot 3 = 1 \qquad 1 \cdot 2 + 0 \cdot 4 = 2` },
            ],
            result: { say: "Sale A con las filas intercambiadas.", tex: String.raw`BA = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}` },
          },
          {
            id: "matrices-conm-nunca-conmuta",
            question: "¿Entonces AB nunca es igual a BA?",
            steps: [
              { say: "Probamos con la identidad: da igual el orden.", tex: String.raw`AI = IA = A` },
              { say: "Probamos A por sí misma: también coincide.", tex: String.raw`A \cdot A = A \cdot A` },
              { say: "Concluimos que a veces conmutan, pero no podemos darlo por hecho." },
            ],
            result: { say: "Algunas parejas conmutan, pero en general AB y BA son distintas: basta un ejemplo como este." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "matrices-conm-consecuencia",
            question: "¿Qué cambia en la práctica que no conmute?",
            steps: [
              { say: "Desarrollamos un cuadrado: no podemos juntar AB y BA.", tex: String.raw`(A + B)^2 = A^2 + AB + BA + B^2` },
              { say: "Solo si conmutaran nos quedaría el 2AB de siempre." },
              { say: "Al despejar en ecuaciones, tenemos que multiplicar siempre por el mismo lado." },
            ],
            result: { say: "Las identidades notables y los despejes cambian: el orden de los factores importa." },
          },
        ],
      },
    ],
  },

  /* 2 · Potencias de una matriz: A = (1 1 ; 0 1) → Aⁿ = (1 n ; 0 1). */
  {
    id: "e2b-matrices-potencias",
    setId: "e2b-matrices",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "matrices-pot-elevar-casillas",
            question: "¿A² no es elevar al cuadrado cada elemento?",
            steps: [
              { say: "Recordamos que A² significa A · A, con el producto fila por columna.", tex: String.raw`A^2 = A \cdot A` },
              { say: "Si elevamos casilla a casilla nos quedaría la misma A, porque 1² = 1 y 0² = 0." },
              { say: "En cambio, si multiplicamos, el 1 de arriba a la derecha pasa a 2." },
            ],
            result: { say: "No: A² es el producto A · A, no los cuadrados de cada casilla." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "matrices-pot-a2",
            question: "¿Cómo sale A²?",
            steps: [
              { say: "Multiplicamos A por A, fila por columna.", tex: String.raw`\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}` },
              { say: "Calculamos la casilla de arriba a la derecha: fila 1 por columna 2.", tex: String.raw`1 \cdot 1 + 1 \cdot 1 = 2` },
              { say: "Las otras tres nos dan 1, 0 y 1.", tex: String.raw`1 \cdot 1 + 1 \cdot 0 = 1 \qquad 0 \cdot 1 + 1 \cdot 0 = 0 \qquad 0 \cdot 1 + 1 \cdot 1 = 1` },
            ],
            result: { say: "Solo crece la casilla de arriba a la derecha.", tex: String.raw`A^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}` },
          },
          {
            id: "matrices-pot-a3",
            question: "¿A³ hay que calcularlo desde cero?",
            steps: [
              { say: "Aprovechamos A², que ya tenemos, y lo multiplicamos por A.", tex: String.raw`A^3 = A^2 \cdot A` },
              { say: "Hacemos fila 1 de A² por columna 2 de A.", tex: String.raw`1 \cdot 1 + 2 \cdot 1 = 3` },
            ],
            result: { say: "Cada potencia sale de la anterior por A.", tex: String.raw`A^3 = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "matrices-pot-por-que-suma-uno",
            question: "¿Por qué ese elemento sube de uno en uno?",
            steps: [
              { say: "Multiplicamos una potencia cualquiera, con k arriba a la derecha, por A.", tex: String.raw`\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}` },
              { say: "Calculamos esa casilla: fila 1 por columna 2.", tex: String.raw`1 \cdot 1 + k \cdot 1 = k + 1` },
            ],
            result: { say: "Cada vez que multiplicamos por A, ese elemento suma 1." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "matrices-pot-induccion",
            question: "¿Qué es demostrarlo por inducción?",
            steps: [
              { say: "Comprobamos que la fórmula vale para n = 1: es la propia A.", tex: String.raw`A^1 = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}` },
              { say: "Suponemos que vale para n y vemos que entonces vale para n + 1.", tex: String.raw`A^{n+1} = A^n A = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & n + 1 \\ 0 & 1 \end{pmatrix}` },
              { say: "Encadenamos: de 1 pasamos a 2, de 2 a 3, y así con todos.", note: "Es como una fila de fichas de dominó: cae la primera y cada una tira la siguiente." },
            ],
            result: { say: "Con el primer caso y el paso de n a n + 1, la fórmula queda probada para todo n." },
          },
          {
            id: "matrices-pot-para-que",
            question: "¿Para qué sirve tener la fórmula de Aⁿ?",
            steps: [
              { say: "Calculamos A¹⁰⁰ sin hacer cien productos: solo sustituimos n = 100.", tex: String.raw`A^{100} = \begin{pmatrix} 1 & 100 \\ 0 & 1 \end{pmatrix}` },
            ],
            result: { say: "La fórmula nos da cualquier potencia al momento." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "matrices-pot-otras-matrices",
            question: "¿Siempre se puede encontrar Aⁿ así?",
            steps: [
              { say: "Calculamos unas cuantas potencias y buscamos un patrón; aquí lo hay porque A es muy sencilla." },
              {
                say: "Con otras matrices nos puede salir un ciclo, por ejemplo si alguna potencia da la identidad.",
                tex: String.raw`B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} \qquad B^2 = I`,
              },
            ],
            result: { say: "El método es el mismo: calcular las primeras, ver el patrón y generalizarlo." },
          },
        ],
      },
    ],
  },

  /* 3 · Matriz inversa: A = (2 1 ; 5 3) → A⁻¹ = (3 −1 ; −5 2). */
  {
    id: "e2b-matrices-inversa",
    setId: "e2b-matrices",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "matrices-inv-que-es",
            question: "¿Qué es la inversa de una matriz?",
            steps: [
              { say: "Buscamos una matriz que, multiplicada por A, nos dé la identidad.", tex: String.raw`A \cdot A^{-1} = A^{-1} \cdot A = I` },
              { say: "Pensamos en 1/a con los números: la inversa deshace lo que hace A." },
              { say: "No dividimos entre A: con matrices no existe la división, multiplicamos por su inversa.", note: "Por eso A⁻¹ no se escribe como 1/A." },
            ],
            result: { say: "La inversa es la matriz que, multiplicada por A, da la identidad." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "matrices-inv-det-cero",
            question: "¿Por qué si el determinante es cero no hay inversa?",
            steps: [
              { say: "Usamos que el determinante de un producto es el producto de determinantes.", tex: String.raw`|A| \cdot |A^{-1}| = |I| = 1` },
              { say: "Si |A| fuera 0, nos quedaría 0 = 1, que es imposible.", tex: String.raw`0 \cdot |A^{-1}| = 0` },
            ],
            result: { say: "Con determinante 0 ninguna matriz puede deshacer A: no tiene inversa." },
          },
          {
            id: "matrices-inv-como-det",
            question: "¿Cómo se calcula el determinante de orden 2?",
            steps: [
              { say: "Multiplicamos la diagonal principal y le restamos el producto de la otra.", tex: String.raw`\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc` },
              { say: "Sustituimos los valores de A.", tex: String.raw`2 \cdot 3 - 1 \cdot 5 = 6 - 5 = 1` },
            ],
            result: { say: "El determinante de A vale 1.", tex: String.raw`|A| = 1` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "matrices-inv-truco-orden-2",
            question: "¿Por qué funciona lo de intercambiar la diagonal y cambiar signos?",
            steps: [
              { say: "Multiplicamos A por la matriz que sale del truco.", tex: String.raw`\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}` },
              { say: "Calculamos: en la diagonal nos sale el determinante y fuera de ella, cero.", tex: String.raw`= \begin{pmatrix} ad - bc & 0 \\ 0 & ad - bc \end{pmatrix}` },
              { say: "Dividimos entre el determinante y nos queda la identidad." },
            ],
            result: { say: "Esa matriz por A da |A| veces la identidad; dividiendo entre |A| obtenemos la inversa.", tex: String.raw`A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}` },
          },
          {
            id: "matrices-inv-donde-fraccion",
            question: "¿Y dónde queda la fracción 1/|A|?",
            steps: [
              { say: "Sustituimos |A| = 1: dividir entre 1 no cambia nada.", tex: String.raw`\frac{1}{1}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}` },
              { say: "Si el determinante fuera otro número, dividiríamos cada casilla entre él y nos saldrían fracciones." },
            ],
            result: { say: "Como |A| = 1, la inversa tiene todos sus elementos enteros." },
          },
          {
            id: "matrices-inv-orden-3",
            question: "¿Este truco vale para matrices 3 × 3?",
            steps: [
              { say: "Comprobamos que no: en orden 3 necesitamos la matriz adjunta.", tex: String.raw`A^{-1} = \frac{1}{|A|}\,(\operatorname{Adj} A)^t` },
              { say: "Vemos que el truco de orden 2 es justo esa fórmula, que en 2 × 2 se queda muy corta." },
            ],
            result: { say: "Solo sirve en orden 2; para 3 × 3 usamos adjuntos o Gauss." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "matrices-inv-comprobacion",
            question: "¿Cómo salen los ceros y unos al comprobar?",
            steps: [
              { say: "Hacemos fila 1 de A por las columnas de la inversa.", tex: String.raw`2 \cdot 3 + 1 \cdot (-5) = 1 \qquad 2 \cdot (-1) + 1 \cdot 2 = 0` },
              { say: "Hacemos fila 2 de A por las columnas de la inversa.", tex: String.raw`5 \cdot 3 + 3 \cdot (-5) = 0 \qquad 5 \cdot (-1) + 3 \cdot 2 = 1` },
            ],
            result: { say: "Sale la identidad, así que la inversa es correcta.", tex: String.raw`A \cdot A^{-1} = I` },
          },
          {
            id: "matrices-inv-otro-orden",
            question: "¿Hace falta comprobar también A⁻¹ · A?",
            steps: [
              { say: "Sabemos que, en matrices cuadradas, si A · B = I entonces también B · A = I." },
              { say: "Lo podemos comprobar igualmente.", tex: String.raw`\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}` },
            ],
            result: { say: "Con un solo orden basta, aunque el otro también da la identidad." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "matrices-inv-inversa-inversa",
            question: "¿Cuál sería la inversa de A⁻¹?",
            steps: [
              { say: "Leemos la igualdad A⁻¹ · A = I al revés: A deshace a A⁻¹." },
              { say: "Lo vemos con el truco: intercambiamos la diagonal de A⁻¹ y cambiamos los signos de la otra.", tex: String.raw`\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}^{-1} = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}` },
            ],
            result: { say: "La inversa de la inversa es la propia A.", tex: String.raw`(A^{-1})^{-1} = A` },
          },
        ],
      },
    ],
  },

  /* 4 · Ecuación matricial: AX = B → X = A⁻¹B = (1 ; −1). */
  {
    id: "e2b-matrices-ecuacion",
    setId: "e2b-matrices",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "matrices-ec-que-es-x",
            question: "¿Qué tamaño tiene la X que buscamos?",
            steps: [
              { say: "Miramos los tamaños: A es 2 × 2 y B es 2 × 1.", tex: String.raw`(2 \times 2) \cdot X = (2 \times 1)` },
              { say: "Necesitamos que X tenga 2 filas para poder multiplicar, y 1 columna para que salga como B.", tex: String.raw`X = \begin{pmatrix} x \\ y \end{pmatrix}` },
              { say: "Vemos que es un sistema escrito en forma de matrices.", tex: String.raw`2x + y = 1 \qquad 5x + 3y = 2` },
            ],
            result: { say: "X es una columna de dos números: resolver AX = B es resolver un sistema de dos ecuaciones." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "matrices-ec-por-que-izquierda",
            question: "¿Por qué la inversa va a la izquierda y no a la derecha?",
            steps: [
              { say: "Multiplicamos los dos lados por A⁻¹ por la izquierda, que es donde está A.", tex: String.raw`A^{-1}AX = A^{-1}B` },
              { say: "Simplificamos: A⁻¹A es la identidad, y la identidad por X es X.", tex: String.raw`IX = X = A^{-1}B` },
              {
                say: "Si pusiéramos la inversa a la derecha, nos quedaría AXA⁻¹ y A no se iría.",
                note: "Además, BA⁻¹ ni existe aquí: B es 2 × 1 y A⁻¹ es 2 × 2.",
              },
            ],
            result: { say: "Ponemos la inversa en el mismo lado en el que está A, para que se cancele con ella." },
          },
          {
            id: "matrices-ec-dividir",
            question: "¿No se puede dividir B entre A?",
            steps: [
              { say: "Recordamos que con matrices no definimos la división." },
              { say: "Lo que hacemos en su lugar es multiplicar por la inversa, que existe porque |A| = 1." },
            ],
            result: { say: "No se divide: se multiplica por A⁻¹, y en el lado correcto." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "matrices-ec-inversa-anterior",
            question: "¿Por qué podemos usar la inversa de «Matriz inversa»?",
            steps: [
              { say: "Comparamos las matrices: la A de aquí es la misma que la del ejercicio de la inversa.", tex: String.raw`A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}` },
              { say: "Aprovechamos su inversa, ya comprobada.", tex: String.raw`A^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}` },
            ],
            result: { say: "Es la misma matriz, así que tiene la misma inversa." },
          },
          {
            id: "matrices-ec-orden-producto",
            question: "¿Importa escribir A⁻¹B o BA⁻¹?",
            steps: [
              { say: "Miramos los tamaños de A⁻¹B: 2 × 2 por 2 × 1, que da 2 × 1.", tex: String.raw`(2 \times 2)(2 \times 1) = 2 \times 1` },
              { say: "Miramos BA⁻¹: 2 × 1 por 2 × 2, que no se puede multiplicar.", tex: String.raw`(2 \times 1)(2 \times 2)` },
            ],
            result: { say: "Sí importa: aquí BA⁻¹ ni siquiera existe." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "matrices-ec-cuentas",
            question: "¿De dónde salen 3 − 2 y −5 + 4?",
            steps: [
              { say: "Hacemos fila 1 de la inversa por la columna B.", tex: String.raw`3 \cdot 1 + (-1) \cdot 2 = 3 - 2 = 1` },
              { say: "Hacemos fila 2 de la inversa por la columna B.", tex: String.raw`(-5) \cdot 1 + 2 \cdot 2 = -5 + 4 = -1` },
            ],
            result: { say: "Son las dos filas de A⁻¹ multiplicadas por la columna B.", tex: String.raw`X = \begin{pmatrix} 1 \\ -1 \end{pmatrix}` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "matrices-ec-comprobar",
            question: "¿Cómo compruebo que X está bien?",
            steps: [
              { say: "Multiplicamos A por la X que nos ha salido.", tex: String.raw`\begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}\begin{pmatrix} 1 \\ -1 \end{pmatrix} = \begin{pmatrix} 2 - 1 \\ 5 - 3 \end{pmatrix}` },
              { say: "Vemos que sale B.", tex: String.raw`= \begin{pmatrix} 1 \\ 2 \end{pmatrix}` },
            ],
            result: { say: "AX da B: la solución es correcta, x = 1 e y = −1." },
          },
        ],
      },
    ],
  },

  /* 5 · Rango de una matriz: (1 2 3 ; 2 4 6 ; 1 0 1) → rango 2. */
  {
    id: "e2b-matrices-rango",
    setId: "e2b-matrices",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "matrices-rango-que-es",
            question: "¿Qué mide el rango de una matriz?",
            steps: [
              { say: "Contamos cuántas filas aportan información nueva: las que no se pueden sacar de las otras." },
              { say: "Lo calculamos como el orden del mayor menor no nulo.", note: "Da lo mismo contar filas o columnas: el rango es el mismo." },
            ],
            result: { say: "El rango es el número de filas (o columnas) linealmente independientes." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "matrices-rango-como-veo-doble",
            question: "¿Cómo veo que la segunda fila es el doble de la primera?",
            steps: [
              { say: "Dividimos cada elemento de la fila 2 entre el de la fila 1, en la misma columna.", tex: String.raw`\frac{2}{1} = \frac{4}{2} = \frac{6}{3} = 2` },
              { say: "Nos sale siempre 2: las filas son proporcionales." },
            ],
            result: { say: "Todos los cocientes valen 2, así que F₂ = 2F₁.", tex: String.raw`F_2 = 2F_1` },
          },
          {
            id: "matrices-rango-no-aporta",
            question: "¿Por qué decimos que no aporta nada nuevo?",
            steps: [
              { say: "Sabemos la fila 1; con ella construimos la 2 sin mirarla, multiplicando por 2." },
              { say: "Si la quitamos, no perdemos nada que no podamos reconstruir.", note: "En un sistema sería una ecuación repetida, multiplicada por 2." },
            ],
            result: { say: "Una fila que sale de las demás no suma al rango." },
          },
          {
            id: "matrices-rango-det-cero",
            question: "¿Entonces el determinante 3 × 3 es cero?",
            steps: [
              { say: "Recordamos que si dos filas son proporcionales, el determinante es 0." },
              { say: "Deducimos que el rango no puede ser 3.", tex: String.raw`|A| = 0 \to \operatorname{rg}(A) < 3` },
            ],
            result: { say: "Sí: con F₂ = 2F₁ el determinante es 0 y el rango es menor que 3." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "matrices-rango-menor",
            question: "¿Qué es un menor y cuál cogemos?",
            steps: [
              { say: "Llamamos menor al determinante que sale de quedarnos con unas filas y otras tantas columnas." },
              { say: "Tomamos las filas 1 y 3 (la 2 ya no aporta) y las columnas 1 y 2.", tex: String.raw`\begin{vmatrix} 1 & 2 \\ 1 & 0 \end{vmatrix} = 1 \cdot 0 - 2 \cdot 1 = -2` },
            ],
            result: { say: "Nos basta con encontrar un menor de orden 2 que no sea cero." },
          },
          {
            id: "matrices-rango-otro-menor",
            question: "¿Y si hubiera elegido otras columnas?",
            steps: [
              { say: "Probamos las columnas 2 y 3 con las filas 1 y 3.", tex: String.raw`\begin{vmatrix} 2 & 3 \\ 0 & 1 \end{vmatrix} = 2 - 0 = 2` },
              { say: "Nos sale otro valor, pero lo que importa es que tampoco es cero." },
              { say: "Si un menor diera 0, no concluimos nada: probamos con otro." },
            ],
            result: { say: "Cualquier menor de orden 2 no nulo nos vale para asegurar rango 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "matrices-rango-por-que-2",
            question: "¿Por qué el rango es justo 2 y no 3?",
            steps: [
              { say: "Encontramos un menor de orden 2 distinto de cero: el rango es al menos 2.", tex: String.raw`\operatorname{rg}(A) \geq 2` },
              { say: "Miramos el único menor de orden 3, el determinante entero: vale 0, así que el rango no llega a 3.", tex: String.raw`\operatorname{rg}(A) < 3` },
            ],
            result: { say: "Juntamos las dos cosas: el rango es exactamente 2.", tex: String.raw`\operatorname{rg}(A) = 2` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "matrices-rango-por-gauss",
            question: "¿Se puede calcular el rango con Gauss?",
            steps: [
              { say: "Hacemos ceros bajo el primer pivote: F₂ − 2F₁ y F₃ − F₁.", tex: String.raw`\begin{pmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \\ 0 & -2 & -2 \end{pmatrix}` },
              { say: "Contamos las filas que no son todo ceros: quedan dos." },
            ],
            result: { say: "Sí: escalonamos y contamos las filas no nulas, y también sale 2." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-matrices-potencia-50",
    setId: "e2b-matrices",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "mab2-potencia-50-1a",
            question: "¿Cómo sale A²?",
            steps: [
              { say: "Multiplicamos filas por columnas: la primera fila (0, 1) por la primera columna (0, −1) da −1." },
            ],
            result: { say: "A² = −I." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "mab2-potencia-50-2a",
            question: "¿Por qué se repite?",
            steps: [
              { say: "Comprobamos que A elevado a 4 es I: a partir de ahí, multiplicar por esa potencia no cambia nada." },
            ],
            result: { say: "Ciclo de 4." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "mab2-potencia-50-3a",
            question: "¿Por qué la potencia 48?",
            steps: [
              { say: "Buscamos el mayor múltiplo de 4 que cabe en 50: 48, y queda A²." },
            ],
            result: { say: "−I." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-matrices-conmutan",
    setId: "e2b-matrices",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "mab2-conmutan-1a",
            question: "¿Qué es conmutar?",
            steps: [
              { say: "Pedimos que AX = XA: el orden no importa." },
            ],
            result: { say: "En general no pasa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "mab2-conmutan-2a",
            question: "¿Por qué dos productos?",
            steps: [
              { say: "Calculamos los dos porque el producto de matrices no es conmutativo." },
            ],
            result: { say: "AX y XA." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "mab2-conmutan-3a",
            question: "¿Por qué c = 0?",
            steps: [
              { say: "Restamos a a los dos lados de a + c = a." },
            ],
            result: { say: "Y de b + d = a + b, d = a." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "mab2-conmutan-4a",
            question: "¿Cuántas hay?",
            steps: [
              { say: "Contamos los números libres: a y b pueden ser cualquiera." },
            ],
            result: { say: "Infinitas." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-matrices-sistema-matricial",
    setId: "e2b-matrices",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "mab2-sistema-matricial-1a",
            question: "¿Se puede sumar ecuaciones?",
            steps: [
              { say: "Sumamos matrices igual que números: elemento a elemento." },
            ],
            result: { say: "Reducción, como con números." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "mab2-sistema-matricial-2a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Restamos X − Y y nos da (1 −1; 0 2)." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-matrices-gauss-jordan",
    setId: "e2b-matrices",
    index: 9,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "mab2-gauss-jordan-1a",
            question: "¿Por qué la identidad?",
            steps: [
              { say: "Aplicamos a la identidad las mismas operaciones que convierten A en I: eso es multiplicar por la inversa." },
            ],
            result: { say: "Matriz ampliada." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "mab2-gauss-jordan-2a",
            question: "¿Por qué F₃ − F₁?",
            steps: [
              { say: "Restamos la primera fila para que el 1 de abajo se haga 0." },
            ],
            result: { say: "Tercera fila (0 0 1 | −1 0 1)." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "mab2-gauss-jordan-3a",
            question: "¿Por qué ahora F₁ − F₃?",
            steps: [
              { say: "Usamos la tercera fila nueva para quitar el 1 de arriba a la derecha." },
            ],
            result: { say: "Primera fila (1 0 0 | 2 0 −1)." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "mab2-gauss-jordan-4a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Multiplicamos A por la inversa: la primera fila (1, 0, 1) por la primera columna (2, 0, −1) da 1." },
            ],
            result: { say: "Sale la identidad." },
          },
        ],
      },
    ],
  },
];
