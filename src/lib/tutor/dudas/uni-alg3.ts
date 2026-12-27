import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Álgebra Lineal: dudas de alumno de cada ejercicio del cuaderno `alg3-ejercicios` (Tema 3, Espacios
 * vectoriales; `ejercicios/uni-alg/EspaciosEjercicios.tsx`, con los de examen detrás). Una duda por paso, en orden: la
 * primera va al paso 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Álgebra Lineal";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `ualg3-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, doubts: Doubt[]): ExerciseDoubts => ({
  id: `alg3-${slug}`,
  setId: "alg3-ejercicios",
  index,
  course: COURSE,
  sections: doubts.map((doubt, k) => ({ at: k + 1, doubts: [doubt] })),
});

export const DUDAS_UNI_ALG3: ExerciseDoubts[] = [
  // ── Propios ────────────────────────────────────────────────────────────
  ejercicio(0, "recta-parabola", [
    duda("rp-generico", "¿Por qué escribimos los vectores así?", [
      paso("Usamos la condición y = 3x: la segunda componente es el triple de la primera.", r`(a,\ 3a)`),
      paso("Dejamos a y b sin fijar para que valga para cualquier pareja.", r`(b,\ 3b)`),
    ], "Así lo que probemos vale para todos los vectores de S."),
    duda("rp-combinacion", "¿Cómo vemos que la combinación sigue en S?", [
      paso("Sumamos componente a componente.", r`(\lambda a + \mu b,\ 3\lambda a + 3\mu b)`),
      paso("Sacamos factor común 3 en la segunda.", r`3(\lambda a + \mu b)`),
    ], "Vuelve a ser el triple de la primera: está en S."),
    duda("rp-contraejemplo", "¿Por qué basta un solo ejemplo para T?", [
      paso("Recordamos que ser subespacio exige que funcione para todos los vectores y todos los números.", r`\lambda u \text{ en } T`),
      paso("Mostramos un caso que falla y la condición ya no se cumple.", r`2^2 = 4,\ \text{no } 2`),
    ], "Un contraejemplo basta para decir que no."),
  ]),
  ejercicio(1, "combinacion-dos", [
    duda("cd-generica", "¿Cómo sale (a, a + b, −b)?", [
      paso("Multiplicamos cada vector por su coeficiente.", r`(a, a, 0) + (0, b, -b)`),
      paso("Sumamos componente a componente.", r`(a,\ a + b,\ -b)`),
    ], "Es la forma de todas las combinaciones de u y v."),
    duda("cd-igualar", "¿Por qué empezamos por la primera y la tercera?", [
      paso("Miramos cuáles tienen un solo coeficiente.", r`a = 2,\quad -b = -3`),
      paso("Despejamos directamente de ellas.", r`b = 3`),
    ], "La segunda queda para comprobar."),
    duda("cd-comprobar", "¿Qué pasaría si la segunda no se cumpliera?", [
      paso("Sustituimos a y b en la segunda componente.", r`2 + 3 = 5`),
      paso("Si no diera 5, concluiríamos que el sistema es incompatible.", r`w \text{ no sería combinación}`),
    ], "Aquí da 5: w = 2u + 3v."),
  ]),
  ejercicio(2, "generan-r3", [
    duda("gr-det", "¿Por qué calculamos un determinante?", [
      paso("Notamos que hay tantos vectores como componentes: la matriz es cuadrada.", r`3 \times 3`),
      paso("Usamos que el rango es 3 justo cuando el determinante no es 0.", r`\det \ne 0`),
    ], "Es la forma más rápida de saber el rango."),
    duda("gr-generan", "¿Por qué rango 3 quiere decir que generan?", [
      paso("Contamos: generan un subespacio de dimensión 3.", r`\dim = 3`),
      paso("Recordamos que el único subespacio de dimensión 3 dentro del espacio es el propio espacio.", r`\mathbb{R}^3`),
    ], "Además son base, porque son justo 3."),
  ]),
  ejercicio(3, "independencia-k", [
    duda("ik-desarrollo", "¿Cómo sale 1 − k²?", [
      paso("Desarrollamos por la primera fila; el 0 del centro no aporta.", r`1\begin{vmatrix} 1 & 1 \\ 1 & 2 \end{vmatrix} + k\begin{vmatrix} 0 & 1 \\ k & 1 \end{vmatrix}`),
      paso("Calculamos los dos menores.", r`1 \cdot 1 + k(0 - k) = 1 - k^2`),
    ], "El signo del tercer adjunto es positivo."),
    duda("ik-raices", "¿Cómo resolvemos 1 − k² = 0?", [
      paso("Despejamos k².", r`k^2 = 1`),
      paso("Tomamos las dos raíces.", r`k = 1,\quad k = -1`),
    ], "En esos dos valores los vectores son dependientes."),
    duda("ik-conclusion", "¿Qué pasa si k vale 1?", [
      paso("Sustituimos k = 1 en los vectores.", r`(1,0,1),\ (0,1,1),\ (1,1,2)`),
      paso("Vemos que el tercero es la suma de los dos primeros.", r`(1,0,1) + (0,1,1) = (1,1,2)`),
    ], "Son ligados, como dice el determinante."),
  ]),
  ejercicio(4, "polinomios-libres", [
    duda("pl-coordenadas", "¿Cómo se pasan los polinomios a coordenadas?", [
      paso("Escribimos cada coeficiente en el orden 1, x, x².", r`1 + x = 1 + 1x + 0x^2`),
      paso("Tomamos la lista de coeficientes.", r`(1,\ 1,\ 0)`),
    ], "Así trabajamos como en el espacio de tres componentes."),
    duda("pl-det", "¿Cómo sale el 2?", [
      paso("Desarrollamos por la primera fila.", r`1(1 \cdot 1 - 1 \cdot 0) - 1(0 \cdot 1 - 1 \cdot 1)`),
      paso("Operamos.", r`1 + 1 = 2`),
    ], "El último término va multiplicado por 0."),
    duda("pl-base", "¿Por qué además son base?", [
      paso("Contamos: son 3 vectores libres.", r`3`),
      paso("Comparamos con la dimensión del espacio de polinomios de grado como mucho 2.", r`\dim \mathbb{R}_2[x] = 3`),
    ], "Tantos libres como la dimensión: son base."),
  ]),
  ejercicio(5, "simetricas", [
    duda("si-condicion", "¿Por qué solo queda b = c?", [
      paso("Comparamos casilla a casilla la matriz y su traspuesta.", r`a = a,\ b = c,\ c = b,\ d = d`),
      paso("Vemos que las dos de la diagonal no dicen nada y las otras dos dicen lo mismo.", r`b = c`),
    ], "Una sola ecuación en un espacio de dimensión 4."),
    duda("si-base", "¿Cómo sabemos que las tres matrices son libres?", [
      paso("Miramos dónde tiene cada una sus unos: en casillas distintas.", r`(1,0,0,0),\ (0,1,1,0),\ (0,0,0,1)`),
      paso("Vemos que ninguna se puede sacar combinando las otras.", r`\operatorname{rg} = 3`),
    ], "La dimensión es 3 = 4 − 1."),
  ]),
  ejercicio(6, "completar", [
    duda("co-cual", "¿Por qué probamos con e₃?", [
      paso("Miramos los dos vectores: ninguno tiene solo tercera componente.", r`(1,2,0),\ (0,1,1)`),
      paso("Elegimos uno que deje la matriz triangular y el determinante sea fácil.", r`e_3 = (0, 0, 1)`),
    ], "e₁ también serviría; lo comprobamos siempre con el rango."),
    duda("co-triangular", "¿Por qué el determinante es el producto de la diagonal?", [
      paso("Notamos que bajo la diagonal todo es 0.", r`\begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}`),
      paso("Multiplicamos la diagonal.", r`1 \cdot 1 \cdot 1 = 1`),
    ], "En una triangular, el determinante es el producto de la diagonal."),
    duda("co-base", "¿Por qué basta que sean libres?", [
      paso("Contamos: son 3 vectores.", r`3`),
      paso("Recordamos que en dimensión 3, tres vectores libres ya generan todo.", r`\dim \mathbb{R}^3 = 3`),
    ], "Libres y en número igual a la dimensión: base."),
  ]),
  ejercicio(7, "polinomio-base", [
    duda("pb-agrupar", "¿Cómo agrupamos por potencias?", [
      paso("Juntamos los términos independientes.", r`a + b + c`),
      paso("Juntamos los de x y luego el de x².", r`(b + c)x + cx^2`),
    ], "Ahora se puede comparar con p coeficiente a coeficiente."),
    duda("pb-igualar", "¿Por qué podemos igualar coeficientes?", [
      paso("Recordamos que dos polinomios son iguales si tienen los mismos coeficientes.", r`3 + 2x + x^2`),
      paso("Igualamos potencia a potencia.", r`a + b + c = 3,\ b + c = 2,\ c = 1`),
    ], "Sale un sistema triangular."),
    duda("pb-resolver", "¿Cómo resolvemos el sistema?", [
      paso("Empezamos por la última ecuación.", r`c = 1`),
      paso("Sustituimos hacia arriba.", r`b = 1,\quad a = 1`),
    ], "Comprobamos: 1 + (1 + x) + (1 + x + x²) = 3 + 2x + x²."),
  ]),
  ejercicio(8, "cambio-r2", [
    duda("cr-columnas", "¿Por qué en columnas?", [
      paso("Recordamos que P por las coordenadas en B debe dar la combinación de los vectores de B.", r`P \begin{pmatrix} a \\ b \end{pmatrix} = a(1,1) + b(1,2)`),
      paso("Colocamos cada vector en una columna para que eso ocurra.", r`P = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}`),
    ], "Las columnas son los vectores de B en la canónica."),
    duda("cr-inversa", "¿Cómo invertimos una matriz 2 por 2?", [
      paso("Calculamos el determinante.", r`1 \cdot 2 - 1 \cdot 1 = 1`),
      paso("Cambiamos de sitio la diagonal, cambiamos el signo del resto y dividimos.", r`\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}`),
    ], "Con determinante 1 no hay que dividir nada."),
    duda("cr-producto", "¿Cómo comprobamos el resultado?", [
      paso("Hacemos la combinación con las coordenadas obtenidas.", r`1(1,1) + 3(1,2)`),
      paso("Sumamos.", r`(4,\ 7)`),
    ], "Sale w: las coordenadas son correctas."),
  ]),
  ejercicio(9, "implicitas-plano", [
    duda("ip-cuantas", "¿Cómo sabemos que hay una sola implícita?", [
      paso("Vemos que los dos generadores no son proporcionales.", r`\dim U = 2`),
      paso("Restamos de la dimensión del espacio.", r`3 - 2 = 1`),
    ], "Un plano de tres dimensiones tiene una ecuación."),
    duda("ip-det", "¿Por qué el determinante tiene que ser 0?", [
      paso("Pedimos que (x, y, z) sea combinación de los dos generadores.", r`\operatorname{rg} = 2`),
      paso("Recordamos que con una matriz cuadrada, rango menor que 3 es determinante 0.", r`\det = 0`),
    ], "Esa igualdad es la implícita."),
    duda("ip-desarrollo", "¿Cómo sale 6x − 3y + z?", [
      paso("Desarrollamos por la primera fila.", r`1(z - 3y) - 2(0 \cdot z - 3x) + 0`),
      paso("Ordenamos.", r`6x - 3y + z`),
    ], "Comprobamos con (1, 2, 0): 6 − 6 = 0."),
  ]),
  ejercicio(10, "rectas-directa", [
    duda("rd-rango", "¿Por qué la suma tiene dimensión 2?", [
      paso("Juntamos los generadores de las dos rectas.", r`(1,0,0),\ (0,1,1)`),
      paso("Vemos que no son proporcionales: el rango es 2.", r`\operatorname{rg} = 2`),
    ], "La suma es el plano que generan."),
    duda("rd-grassmann", "¿Cómo sale la dimensión de la intersección?", [
      paso("Escribimos la fórmula de Grassmann.", r`\dim(U \cap W) = \dim U + \dim W - \dim(U + W)`),
      paso("Sustituimos.", r`1 + 1 - 2 = 0`),
    ], "Dimensión 0 quiere decir que solo está el vector nulo."),
    duda("rd-suplementario", "¿Por qué no son suplementarios?", [
      paso("Recordamos que suplementarios exige que la suma sea todo el espacio.", r`U \oplus W = \mathbb{R}^3`),
      paso("Comparamos dimensiones.", r`2 < 3`),
    ], "Son suma directa, pero les falta una dirección."),
  ]),
  // ── Examen y hojas ─────────────────────────────────────────────────────
  ejercicio(11, "tres-conjuntos", [
    duda("tc-separar", "¿Cómo separamos los parámetros?", [
      paso("Escribimos el vector con sus componentes.", r`(a,\ b,\ a + b,\ c)`),
      paso("Agrupamos lo que va con a, con b y con c.", r`a(1,0,1,0) + b(0,1,1,0) + c(0,0,0,1)`),
    ], "Cada parámetro da un vector."),
    duda("tc-libres", "¿Cómo vemos que los tres son libres?", [
      paso("Miramos las componentes x, y y t: cada vector tiene un 1 donde los otros tienen 0.", r`x:\ a,\quad y:\ b,\quad t:\ c`),
      paso("Concluimos que una combinación nula obliga a a = b = c = 0.", r`\operatorname{rg} = 3`),
    ], "Por eso la dimensión es 3."),
    duda("tc-v2", "¿Por qué falla V₂?", [
      paso("Sumamos dos vectores con t = 2.", r`2 + 2 = 4`),
      paso("Comprobamos que el resultado ya no cumple t = 2.", r`4 \ne 2`),
    ], "Además, el vector nulo no tiene t = 2."),
    duda("tc-v3", "¿Por qué una ecuación homogénea da subespacio?", [
      paso("Tomamos dos vectores que cumplan la ecuación y los combinamos.", r`\lambda(x_1 + y_1 + z_1) + \mu(x_2 + y_2 + z_2)`),
      paso("Sustituimos: cada paréntesis vale 0.", r`\lambda \cdot 0 + \mu \cdot 0 = 0`),
    ], "La combinación cumple la ecuación: es subespacio de dimensión 3."),
  ]),
  ejercicio(12, "interseccion-reparto", [
    duda("ir-juntar", "¿Cómo simplificamos las dos ecuaciones?", [
      paso("Sustituimos z = x + y en la segunda.", r`x + y + x + y = 0`),
      paso("Despejamos.", r`x + y = 0,\quad z = 0`),
    ], "La intersección cumple las dos implícitas a la vez."),
    duda("ir-base", "¿Qué incógnitas quedan libres?", [
      paso("Tomamos x = a; de x + y = 0 sale y = −a.", r`(a,\ -a,\ 0,\ t)`),
      paso("Separamos por parámetros.", r`a(1,-1,0,0) + t(0,0,0,1)`),
    ], "Dos parámetros: la intersección tiene dimensión 2."),
    duda("ir-grassmann", "¿Por qué la suma no es directa?", [
      paso("Aplicamos Grassmann con las dimensiones.", r`3 + 3 - 2 = 4`),
      paso("Recordamos que es directa solo si la intersección es el vector nulo.", r`\dim(V_1 \cap V_3) = 2 \ne 0`),
    ], "La suma es todo el espacio, pero no es directa."),
    duda("ir-completar", "¿Por qué e₂ y e₃ completan la base?", [
      paso("Escalonamos los cuatro vectores juntos.", r`(1,-1,0,0),\ (0,1,0,0),\ (0,0,1,0),\ (0,0,0,1)`),
      paso("Vemos que salen cuatro pivotes.", r`\operatorname{rg} = 4`),
    ], "Los vectores añadidos generan un suplementario."),
    duda("ir-reparto", "¿Cómo encontramos los coeficientes?", [
      paso("Escribimos la combinación con los cuatro vectores.", r`a(1,-1,0,0) + b\,e_4 + c\,e_2 + d\,e_3`),
      paso("Igualamos con (3, 2, 1, 0) componente a componente.", r`a = 3,\ b = 0,\ -3 + c = 2,\ d = 1`),
    ], "La parte de la intersección es (3, −3, 0, 0) y la otra (0, 5, 1, 0)."),
  ]),
  ejercicio(13, "base-implicitas", [
    duda("bi-despejar", "¿Por qué despejamos x y t?", [
      paso("Elegimos dos incógnitas que se despejan fácil, una en cada ecuación.", r`x = -y`),
      paso("Sustituimos en la segunda.", r`t = z - x = z + y`),
    ], "Las otras dos, y y z, hacen de parámetros."),
    duda("bi-separar", "¿Cómo salen los dos vectores de la base?", [
      paso("Ponemos y = a, z = b.", r`(-a,\ a,\ b,\ a + b)`),
      paso("Separamos.", r`a(-1,1,0,1) + b(0,0,1,1)`),
    ], "Dos implícitas en un espacio de dimensión 4 dejan dimensión 2."),
    duda("bi-escalonar", "¿Cómo escalonamos los generadores de W?", [
      paso("Ponemos primero (1, −1, 1, 0) y restamos de (1, 1, 0, 1).", r`(0,\ 2,\ -1,\ 1)`),
      paso("Restamos dos veces (0, 1, 2, 2).", r`(0,\ 0,\ -5,\ -3)`),
    ], "Tres filas no nulas: dimensión 3."),
    duda("bi-una", "¿Por qué buscamos una sola ecuación?", [
      paso("Restamos la dimensión de W de la del espacio.", r`4 - 3 = 1`),
      paso("Escribimos una implícita genérica con coeficientes por hallar.", r`ax + by + cz + dt = 0`),
    ], "Los coeficientes salen de que la cumplan los generadores."),
    duda("bi-resolver", "¿Cómo resolvemos el sistema de los coeficientes?", [
      paso("Despejamos de la segunda y de la tercera.", r`a = b - c,\quad d = c - 2b`),
      paso("Sustituimos en la primera y elegimos b = 4.", r`4c = 3b \Rightarrow (1,\ 4,\ 3,\ -5)`),
    ], "Comprobamos con (1, 1, 0, 1): 1 + 4 − 5 = 0."),
  ]),
  ejercicio(14, "suma-suplementario", [
    duda("ss-sustituir", "¿Por qué sustituimos el vector de V en la ecuación de W?", [
      paso("Tomamos el vector genérico de V.", r`(-a,\ a,\ b,\ a + b)`),
      paso("Imponemos que cumpla también la implícita de W.", r`-a + 4a + 3b - 5a - 5b = 0`),
    ], "Los que la cumplen están en los dos subespacios."),
    duda("ss-recta", "¿Cómo sale el vector de la intersección?", [
      paso("Simplificamos la ecuación.", r`-2a - 2b = 0 \Rightarrow b = -a`),
      paso("Sustituimos en el vector genérico.", r`(-a,\ a,\ -a,\ 0) = a(-1,1,-1,0)`),
    ], "Un parámetro: la intersección es una recta."),
    duda("ss-grassmann", "¿Por qué la suma es todo el espacio?", [
      paso("Aplicamos Grassmann.", r`2 + 3 - 1 = 4`),
      paso("Recordamos que un subespacio de dimensión 4 dentro de un espacio de dimensión 4 es el espacio entero.", r`V + W = \mathbb{R}^4`),
    ], "No es directa porque la intersección no es el nulo."),
    duda("ss-completar", "¿Por qué e₁ y e₂ completan la base de V?", [
      paso("Escribimos los cuatro vectores y escalonamos.", r`e_1,\ e_2,\ (0,0,1,1),\ (0,0,0,1)`),
      paso("Contamos los pivotes.", r`\operatorname{rg} = 4`),
    ], "Los añadidos generan un suplementario U."),
    duda("ss-reparto", "¿Cómo despejamos los cuatro coeficientes?", [
      paso("Empezamos por las componentes donde no intervienen e₁ ni e₂: la z y la t.", r`b = 3,\quad a + b = 1 \Rightarrow a = -2`),
      paso("Seguimos con x e y.", r`2 + c = 1,\quad -2 + d = 2`),
    ], "Sale −1 para e₁ y 4 para e₂."),
  ]),
  ejercicio(15, "subespacio-m2", [
    duda("m2-homogeneas", "¿Por qué dos ecuaciones homogéneas dan subespacio?", [
      paso("Combinamos dos matrices que las cumplan.", r`\lambda(a_1 + b_1) + \mu(a_2 + b_2) = 0`),
      paso("Hacemos lo mismo con la segunda ecuación.", r`\lambda(c_1 + 2a_1) + \mu(c_2 + 2a_2) = 0`),
    ], "La combinación cumple las dos: es subespacio."),
    duda("m2-despejar", "¿Qué letras dejamos libres?", [
      paso("Despejamos b y c, que aparecen una vez cada una.", r`b = -a,\quad c = -2a`),
      paso("Dejamos libres a y d.", r`a,\ d`),
    ], "Dos parámetros: dimensión 2."),
    duda("m2-separar", "¿Cómo separamos la matriz?", [
      paso("Escribimos lo que lleva a.", r`a\begin{pmatrix} 1 & -1 \\ -2 & 0 \end{pmatrix}`),
      paso("Escribimos lo que lleva d.", r`d\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}`),
    ], "Las dos matrices forman una base."),
  ]),
  ejercicio(16, "vectores-b2", [
    duda("vb-columna", "¿Por qué la primera columna son las coordenadas de v₁?", [
      paso("Recordamos qué tiene en columnas una matriz de cambio.", r`P = (\,[v_1]_{B_1}\ [v_2]_{B_1}\ [v_3]_{B_1}\,)`),
      paso("Leemos la primera columna.", r`(1,\ 2,\ -1)_{B_1}`),
    ], "Hay que hacer esa combinación con u₁, u₂ y u₃."),
    duda("vb-combinacion", "¿Cómo sale (2, 1, 0)?", [
      paso("Sumamos u₁ y u₂.", r`(1,0,1) + (1,1,0) = (2,1,1)`),
      paso("Restamos u₃.", r`(2,1,1) - (0,0,1) = (2,1,0)`),
    ], "Es v₂."),
    duda("vb-tercero", "¿Cómo sale (3, 1, 3)?", [
      paso("Multiplicamos u₁ por 2.", r`(2,\ 0,\ 2)`),
      paso("Sumamos u₂ y u₃.", r`(2,0,2) + (1,1,0) + (0,0,1) = (3,1,3)`),
    ], "Es v₃."),
  ]),
  ejercicio(17, "contenido", [
    duda("ct-escalonar", "¿Cómo escalonamos los generadores de U₂?", [
      paso("Ponemos primero (1, 0, 0, 0) y se lo restamos a los otros dos.", r`(0,-1,0,0),\quad (0,1,1,1)`),
      paso("Sumamos las dos filas nuevas.", r`(0,\ 0,\ 1,\ 1)`),
    ], "Tres pivotes: los generadores son libres."),
    duda("ct-implicita", "¿Cómo sabemos que la implícita es z = t?", [
      paso("Miramos las dos últimas componentes de los generadores: siempre coinciden.", r`z = t`),
      paso("Contamos las implícitas que hacen falta.", r`4 - 3 = 1`),
    ], "Una ecuación que cumplen todos y es la única que falta."),
    duda("ct-dentro", "¿Cómo vemos que U₁ está dentro de U₂?", [
      paso("Comprobamos z = t en el primer generador de U₁.", r`(1,0,1,1):\ 1 = 1`),
      paso("Comprobamos el segundo.", r`(0,1,1,1):\ 1 = 1`),
    ], "Sus combinaciones también cumplen z = t."),
    duda("ct-suma", "¿Por qué la suma es U₂?", [
      paso("Notamos que añadir a U₂ vectores que ya están en él no genera nada nuevo.", r`U_1 + U_2 = U_2`),
      paso("Notamos que lo común es todo U₁.", r`U_1 \cap U_2 = U_1`),
    ], "Se cumple Grassmann: 2 + 3 − 2 = 3."),
  ]),
];
