import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 2. Sistemas de ecuaciones lineales y matrices: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_2: TestDoubts = {
  "a2-tamano": [
    { at: 1, doubts: [duda("a2-ta-centro", "¿Por qué tienen que coincidir los del centro?", [
      { say: "Cada casilla es una fila de A por una columna de B, pareja a pareja.", tex: r`a_{11}b_{11} + a_{12}b_{21} + a_{13}b_{31}` },
      { say: "Contamos: una fila de A tiene 3 números y una columna de B también.", tex: r`3 = 3` },
    ], "Si no coincidieran, sobrarían números sin pareja.")] },
    { at: 2, doubts: [duda("a2-ta-resultado", "¿Por qué sale 2 por 2 y no 3 por 3?", [
      { say: "Contamos las filas de A: hay 2, y cada una da una fila del resultado.", tex: r`2\ \text{filas}` },
      { say: "Contamos las columnas de B: hay 2.", tex: r`2\ \text{columnas}` },
    ], "BA, en cambio, sería 3 por 3.")] },
  ],
  "a2-traspuesta": [
    { at: 1, doubts: [duda("a2-tr-casilla", "¿Qué hace la traspuesta con las casillas?", [
      { say: "Cambiamos filas por columnas: la casilla (i; j) pasa a la (j; i).", tex: r`(M^t)_{ij} = M_{ji}` },
      { say: "Aplicamos eso a M = AB.", tex: r`(AB)_{ji} = \text{fila } j \text{ de } A \cdot \text{columna } i \text{ de } B` },
    ], "Falta ver de qué producto sale eso.")] },
    { at: 2, doubts: [duda("a2-tr-orden", "¿Por qué se invierte el orden?", [
      { say: "Recordamos que la columna i de B es la fila i de su traspuesta.", tex: r`\text{columna } i \text{ de } B = \text{fila } i \text{ de } B^t` },
      { say: "Así, la casilla es una fila de la traspuesta de B por una columna de la de A.", tex: r`(B^t A^t)_{ij}` },
    ], "Por eso es B traspuesta por A traspuesta, y no al revés.")] },
  ],
  "a2-det2": [
    { at: 1, doubts: [duda("a2-d2-diagonales", "¿Cuál es la diagonal principal?", [
      { say: "Tomamos la que baja de izquierda a derecha.", tex: r`3,\ 4` },
      { say: "Restamos el producto de la otra, que sube.", tex: r`2,\ -1` },
    ], "ad − bc.")] },
    { at: 2, doubts: [duda("a2-d2-signo", "¿Por qué se suma el 2?", [
      { say: "Calculamos el segundo producto con su signo.", tex: r`(-1) \cdot 2 = -2` },
      { say: "Lo restamos: menos por menos da más.", tex: r`12 - (-2) = 14` },
    ], "Es el error más típico: olvidar el signo del −1.")] },
  ],
  "a2-sarrus": [
    { at: 1, doubts: [duda("a2-sa-triangulos", "¿Cuáles son los triángulos de la diagonal principal?", [
      { say: "Tomamos el elemento (1; 2) con la paralela de abajo, (2; 3), y la esquina (3; 1).", tex: r`2 \cdot 3 \cdot 2 = 12` },
      { say: "Tomamos el (1; 3) con el (2; 1) y el (3; 2).", tex: r`0 \cdot 0 \cdot 0 = 0` },
    ], "Junto con la diagonal, suman 13.")] },
    { at: 2, doubts: [duda("a2-sa-cero", "¿Por qué los de la otra diagonal dan 0?", [
      { say: "Miramos los tres productos: cada uno lleva algún cero.", tex: r`a_{13} = 0,\ a_{32} = 0,\ a_{21} = 0` },
      { say: "Restamos 0.", tex: r`13 - 0 = 13` },
    ], "Los ceros ahorran cuentas.")] },
  ],
  "a2-det-ka": [
    { at: 1, doubts: [duda("a2-ka-filas", "¿Por qué afecta a las tres filas?", [
      { say: "Multiplicamos la matriz por 3: todos sus elementos quedan por 3.", tex: r`3A = (3a_{ij})` },
      { say: "Vemos cada fila como una fila del original por 3.", tex: r`3F_1,\ 3F_2,\ 3F_3` },
    ], "Son tres filas multiplicadas por 3.")] },
    { at: 2, doubts: [duda("a2-ka-factor", "¿Por qué cada fila saca un 3?", [
      { say: "Recordamos que multiplicar una sola fila por k multiplica el determinante por k.", tex: r`\det(\dots, kF_i, \dots) = k \det A` },
      { say: "Lo aplicamos a las tres filas.", tex: r`3 \cdot 3 \cdot 3 = 27` },
    ], "27 por 2 son 54.")] },
  ],
  "a2-det-inversa": [
    { at: 1, doubts: [duda("a2-di-producto", "¿Por qué el determinante de la identidad es 1?", [
      { say: "Notamos que la identidad es triangular.", tex: r`I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}` },
      { say: "Multiplicamos su diagonal.", tex: r`1 \cdot 1 = 1` },
    ], "En cualquier orden vale 1.")] },
    { at: 2, doubts: [duda("a2-di-despejar", "¿Cómo despejamos?", [
      { say: "Escribimos la igualdad con det A = 4.", tex: r`4 \cdot \det(A^{-1}) = 1` },
      { say: "Dividimos entre 4.", tex: r`\det(A^{-1}) = \frac{1}{4}` },
    ], "Si A estira las áreas por 4, la inversa las encoge por 4.")] },
  ],
  "a2-adjunto": [
    { at: 1, doubts: [duda("a2-ad-tachar", "¿Qué fila y columna se tachan?", [
      { say: "Leemos el subíndice: primero la fila, después la columna.", tex: r`A_{12}:\ \text{fila } 1,\ \text{columna } 2` },
      { say: "Tachamos y nos quedamos con lo que no está en ellas.", tex: r`\begin{pmatrix} 4 & 6 \\ 7 & 10 \end{pmatrix}` },
    ], "El menor es −2.")] },
    { at: 2, doubts: [duda("a2-ad-signo", "¿De dónde sale el signo?", [
      { say: "Sumamos fila y columna.", tex: r`1 + 2 = 3` },
      { say: "Como es impar, multiplicamos por −1.", tex: r`(-1)^3 \cdot (-2) = 2` },
    ], "El menor y el adjunto solo se diferencian en el signo.")] },
  ],
  "a2-rango": [
    { at: 1, doubts: [duda("a2-ra-doble", "¿Cómo vemos que es el doble?", [
      { say: "Comparamos las dos filas número a número.", tex: r`(2\ \ 4\ \ 6),\ (1\ \ 2\ \ 3)` },
      { say: "Multiplicamos la primera por 2.", tex: r`2 \cdot (1\ \ 2\ \ 3) = (2\ \ 4\ \ 6)` },
    ], "Una fila proporcional no aporta rango.")] },
    { at: 2, doubts: [duda("a2-ra-contar", "¿Por qué el rango es 2?", [
      { say: "Escribimos la escalonada.", tex: r`\begin{pmatrix} 1 & 2 & 3 \\ 0 & -2 & -2 \\ 0 & 0 & 0 \end{pmatrix}` },
      { say: "Contamos las filas que no son cero.", tex: r`2` },
    ], "Dos pivotes: rango 2.")] },
  ],
  "a2-operacion": [
    { at: 1, doubts: [duda("a2-op-deshacer", "¿Por qué importa que se pueda deshacer?", [
      { say: "Notamos que si una operación se deshace, la matriz nueva da la original.", tex: r`A \to A' \to A` },
      { say: "Concluimos que no se puede ganar ni perder rango en ninguno de los dos sentidos.", tex: r`\operatorname{rg} A' = \operatorname{rg} A` },
    ], "Multiplicar por −3 se deshace multiplicando por −1/3.")] },
    { at: 2, doubts: [duda("a2-op-cero", "¿Y si la fila ya era combinación de las otras?", [
      { say: "Notamos que entonces borrarla no cambia el rango.", tex: r`F_3 = F_1 + F_2` },
      { say: "Pero si era independiente, el rango baja en uno.", tex: r`\operatorname{rg} A - 1` },
    ], "Por eso decimos que puede cambiarlo.")] },
  ],
  "a2-rouche": [
    { at: 1, doubts: [duda("a2-ro-ampliada", "¿Qué es la ampliada?", [
      { say: "Ponemos la columna de términos independientes junto a la matriz de coeficientes.", tex: r`A^* = (A \mid B)` },
      { say: "Comparamos sus rangos: el de la ampliada es igual o uno más.", tex: r`\operatorname{rg} A \le \operatorname{rg} A^*` },
    ], "Si es uno más, el sistema no tiene solución.")] },
    { at: 2, doubts: [duda("a2-ro-fila", "¿Cómo se ve al escalonar?", [
      { say: "Notamos que aparece una fila con ceros en A y algo distinto de cero al final.", tex: r`(0\ \ 0\ \ 0 \mid 5)` },
      { say: "Leemos esa fila como ecuación.", tex: r`0 = 5` },
    ], "Es imposible: incompatible.")] },
  ],
  "a2-parametros": [
    { at: 1, doubts: [duda("a2-pa-compatible", "¿Por qué compatible?", [
      { say: "Comparamos los dos rangos: son iguales.", tex: r`2 = 2` },
      { say: "Aplicamos Rouché-Frobenius.", tex: r`\text{compatible}` },
    ], "Falta ver si es determinado o no.")] },
    { at: 2, doubts: [duda("a2-pa-libres", "¿Por qué la diferencia es el número de parámetros?", [
      { say: "Notamos que hay 2 pivotes: despejamos 2 incógnitas.", tex: r`x_1,\ x_2` },
      { say: "Las otras dos quedan libres.", tex: r`x_3 = s,\ x_4 = t` },
    ], "Dos parámetros: infinitas soluciones.")] },
  ],
  "a2-vf-cuadrado": [
    { at: 1, doubts: [duda("a2-vf-rango", "¿Por qué el rango de la ampliada no pasa de n?", [
      { say: "Contamos las filas de la ampliada: tantas como ecuaciones.", tex: r`n` },
      { say: "Recordamos que el rango no supera el número de filas.", tex: r`\operatorname{rg} A^* \le n` },
    ], "Y no baja del rango de A.")] },
    { at: 2, doubts: [duda("a2-vf-reves", "¿Por qué no vale al revés?", [
      { say: "Notamos que con determinante 0 el rango de A baja.", tex: r`\operatorname{rg} A < n` },
      { say: "La ampliada puede bajar igual (SCI) o no (SI).", tex: r`\text{SCI o SI}` },
    ], "Con det 0 no se sabe aún: hay que mirar la ampliada.")] },
  ],
  "a2-incompatible": [
    { at: 1, doubts: [duda("a2-in-det", "¿Por qué basta mirar a = 4?", [
      { say: "Calculamos el determinante.", tex: r`1 \cdot a - 2 \cdot 2 = a - 4` },
      { say: "Notamos que si no es 0, el rango es 2 en A y en la ampliada.", tex: r`\text{SCD}` },
    ], "Solo en a = 4 puede fallar.")] },
    { at: 2, doubts: [duda("a2-in-b", "¿Por qué b tiene que ser distinto de 6?", [
      { say: "Multiplicamos la primera ecuación por 2.", tex: r`2x + 4y = 6` },
      { say: "Comparamos con la segunda con a = 4.", tex: r`2x + 4y = b` },
    ], "Si b no es 6, las rectas son paralelas; si es 6, son la misma.")] },
  ],
  "a2-homogeneo": [
    { at: 1, doubts: [duda("a2-ho-nula", "¿Por qué siempre está la solución nula?", [
      { say: "Sustituimos x = y = z = 0 en cada ecuación.", tex: r`a \cdot 0 + b \cdot 0 + c \cdot 0 = 0` },
      { say: "Comprobamos que los términos independientes son 0.", tex: r`0 = 0` },
    ], "Por eso un homogéneo nunca es incompatible.")] },
    { at: 2, doubts: [duda("a2-ho-raices", "¿Cómo salen a = 1 y a = −2?", [
      { say: "Igualamos el producto a 0.", tex: r`(a - 1)(a + 2) = 0` },
      { say: "Notamos que un producto es 0 si lo es algún factor.", tex: r`a - 1 = 0,\ a + 2 = 0` },
    ], "En esos valores hay infinitas soluciones.")] },
  ],
  "a2-inversa": [
    { at: 1, doubts: [duda("a2-iv-det", "¿Por qué calculamos antes el determinante?", [
      { say: "Comprobamos si la inversa existe: el determinante no puede ser 0.", tex: r`2 \cdot 2 - 1 \cdot 3 = 1` },
      { say: "Además, hay que dividir entre él.", tex: r`\frac{1}{\det A}` },
    ], "Aquí vale 1 y la división no cambia nada.")] },
    { at: 2, doubts: [duda("a2-iv-comprobar", "¿Cómo lo compruebo?", [
      { say: "Multiplicamos A por la inversa.", tex: r`\begin{pmatrix} 2 & 1 \\ 3 & 2 \end{pmatrix}\begin{pmatrix} 2 & -1 \\ -3 & 2 \end{pmatrix}` },
      { say: "Calculamos dos casillas.", tex: r`4 - 3 = 1,\quad -2 + 2 = 0` },
    ], "Sale la identidad.")] },
  ],
  "a2-sin-inversa": [
    { at: 1, doubts: [duda("a2-si-por-que", "¿Por qué con determinante 0 no hay inversa?", [
      { say: "Suponemos que existiera y tomamos determinantes.", tex: r`\det A \cdot \det(A^{-1}) = 1` },
      { say: "Sustituimos det A = 0.", tex: r`0 = 1` },
    ], "Es imposible: no hay inversa.")] },
    { at: 2, doubts: [duda("a2-si-otras", "¿Las otras tres tienen inversa?", [
      { say: "Calculamos sus determinantes.", tex: r`4 - 6 = -2,\quad 0 - 1 = -1,\quad 6 - 0 = 6` },
      { say: "Ninguno es 0.", tex: r`\det \ne 0` },
    ], "Solo la segunda falla.")] },
  ],
};
