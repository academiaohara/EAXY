import type { ExerciseDoubts } from "../doubts";
import { pcpDoubts, paso } from "./uni-pcp-comun";

/**
 * illi university; Planificación y Control de la Producción: dudas de alumno de cada ejercicio del cuaderno
 * `pcp7-ejercicios` (Tema 1, Modelos lineales; `ejercicios/uni-pcp/ModelosApuntes.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const { ejercicio, duda } = pcpDoubts("pcp7");

export const DUDAS_UNI_PCP7: ExerciseDoubts[] = [
  // ── Mínimo gráfico y precio sombra ─────────────────────────────────────
  ejercicio(0, "minimo", [
    [1, duda("minimo-puntos", "¿Por qué la tercera recta no usa los cortes con los ejes?", [
      paso("Despejamos x₂ y vemos que pasa por (1; 0).", r`x_2 = \tfrac{x_1 - 1}{3}`),
      paso("Buscamos otro punto con números enteros dentro del dibujo.", r`x_1 = 10 \Rightarrow x_2 = 3`),
    ], "Cualquier par de puntos de la recta sirve para dibujarla.")],
    [2, duda("minimo-origen", "¿Para qué probamos el origen?", [
      paso("Sustituimos (0; 0) en la desigualdad.", r`0 \ge 3`),
      paso("Si no la cumple, tomamos el semiplano del otro lado de la recta.", r`\text{no} \Rightarrow \text{lado opuesto}`),
    ], "El origen dice de qué lado de cada recta está la región.")],
    [3, duda("minimo-sentido", "¿Por qué al minimizar vamos en contra del vector?", [
      paso("Recordamos que el vector del objetivo apunta hacia donde z crece.", r`\text{c} = (-2;\ 1)`),
      paso("Para que z baje, movemos la recta en sentido contrario.", r`(2;\ -1)`),
    ], "Minimizar es empujar la recta de nivel contra el vector del objetivo.")],
    [4, duda("minimo-sumar", "¿Por qué sumamos las dos ecuaciones?", [
      paso("Vemos que x₂ tiene signos opuestos en las dos.", r`+x_2;\quad -x_2`),
      paso("Al sumarlas desaparece y despejamos x₁.", r`\tfrac{5}{6}\,x_1 = \tfrac{19}{3} \Rightarrow x_1 = \tfrac{38}{5}`),
    ], "Es el método de reducción para hallar el corte de dos rectas.")],
    [5, duda("minimo-z", "¿Cómo sale −13?", [
      paso("Sustituimos el vértice en el objetivo.", r`-2 \cdot \tfrac{38}{5} + \tfrac{11}{5}`),
      paso("Operamos.", r`-\tfrac{76}{5} + \tfrac{11}{5} = -\tfrac{65}{5} = -13`),
    ], "El valor óptimo es el del objetivo en el vértice óptimo.")],
    [6, duda("minimo-una", "¿Por qué subimos solo una unidad?", [
      paso("Recordamos que el precio sombra es el cambio de z por unidad de recurso.", r`\lambda = \tfrac{\Delta z}{\Delta b}`),
      paso("Con una unidad, vemos que el cociente es el propio cambio de z.", r`\Delta b = 1`),
    ], "Una unidad más da directamente el precio sombra.")],
    [7, duda("minimo-mismas", "¿Por qué el óptimo sigue en las mismas rectas?", [
      paso("Vemos que la recta solo se desplaza un poco, paralela a sí misma.", r`\tfrac{x_1}{2} + x_2 = 7`),
      paso("Comprobamos que el vértice se mueve, pero lo forman las mismas restricciones.", r`(\tfrac{44}{5};\ \tfrac{13}{5})`),
    ], "Mientras el cambio sea pequeño, las restricciones activas no cambian.")],
    [8, duda("minimo-negativo", "¿Un precio sombra negativo es malo?", [
      paso("Vemos que z baja 2 unidades.", r`-15 - (-13) = -2`),
      paso("Como minimizamos, bajar es mejorar.", r`\min z`),
    ], "En un mínimo, un precio sombra negativo significa que el recurso ayuda.")],
  ]),
  // ── Máximo gráfico, precio sombra y rango ──────────────────────────────
  ejercicio(1, "maximo", [
    [1, duda("maximo-cortes", "¿Cómo salen los cortes de 5x + 2y = 140?", [
      paso("Ponemos x = 0 y despejamos y.", r`2y = 140 \Rightarrow y = 70`),
      paso("Ponemos y = 0 y despejamos x.", r`5x = 140 \Rightarrow x = 28`),
    ], "Los cortes con los ejes salen anulando una variable cada vez.")],
    [2, duda("maximo-region", "¿Por qué la región queda abajo a la izquierda?", [
      paso("Comprobamos que el origen cumple las dos desigualdades.", r`0 \le 140;\ 0 \le 80`),
      paso("Tomamos el lado de cada recta donde está el origen.", r`\text{lado del origen}`),
    ], "Con desigualdades de ≤ y términos positivos, la región está del lado del origen.")],
    [3, duda("maximo-vector", "¿Qué indica el vector (30; 20)?", [
      paso("Leemos los coeficientes del objetivo.", r`z = 30x + 20y`),
      paso("Movemos la recta de nivel en esa dirección para que z crezca.", r`(30;\ 20)`),
    ], "El vector del objetivo marca hacia dónde mejora un máximo.")],
    [4, duda("maximo-restar", "¿Por qué restamos las ecuaciones?", [
      paso("Vemos que las dos tienen 2y.", r`2y;\ 2y`),
      paso("Al restar, eliminamos y.", r`4x = 60 \Rightarrow x = 15`),
    ], "Restar elimina la variable con el mismo coeficiente.")],
    [5, duda("maximo-vertices", "¿Por qué comprobamos los otros vértices?", [
      paso("Evaluamos z en (28; 0) y en (0; 40).", r`840;\ 800`),
      paso("Vemos que ninguno supera al corte.", r`1\,100 > 840 > 800`),
    ], "El óptimo de un problema lineal está en el vértice de mayor z.")],
    [6, duda("maximo-141", "¿Por qué ponemos 141?", [
      paso("Añadimos una hora de horno a las 140.", r`140 + 1 = 141`),
      paso("Resolvemos el nuevo corte.", r`x = 15{,}25;\ y = 32{,}375`),
    ], "El precio sombra mide qué da una hora más de horno.")],
    [7, duda("maximo-precio", "¿Qué significa un precio sombra de 5?", [
      paso("Restamos los dos beneficios.", r`1\,105 - 1\,100 = 5`),
      paso("Leemos que cada hora de horno de más vale 5 de beneficio.", r`\lambda_1 = 5`),
    ], "Es lo máximo que convendría pagar por una hora más de horno.")],
    [8, duda("maximo-rango", "¿Por qué el rango termina en los ejes?", [
      paso("Movemos la recta del horno y el vértice resbala por la del montaje.", r`x + 2y = 80`),
      paso("Al llegar a un eje, vemos que la base cambia y el precio sombra deja de valer.", r`(0;\ 40);\ (80;\ 0)`),
    ], "Fuera de 80 a 400 cambian las restricciones activas.")],
  ]),
  // ── Mezcla de aceites ──────────────────────────────────────────────────
  ejercicio(2, "aceites", [
    [1, duda("aceites-variables", "¿Por qué no hay una variable para la mezcla?", [
      paso("Vemos que la mezcla es la suma de los aceites que entran.", r`\textstyle\sum x_i`),
      paso("No añadimos otra variable: ya la tenemos en función de las x.", r`\text{venta} = \textstyle\sum x_i`),
    ], "La mezcla no pierde masa: lo vendido es la suma de lo usado.")],
    [2, duda("aceites-beneficio", "¿Por qué 150 000 − c?", [
      paso("Partimos del precio de venta: 150 000 € por tonelada.", r`150\,000`),
      paso("Restamos lo que cuesta ese aceite.", r`150\,000 - 110\,000 = 40\,000`),
    ], "El beneficio por tonelada es precio menos coste.")],
    [3, duda("aceites-refino", "¿Por qué hay dos restricciones de refino?", [
      paso("Leemos que el refino tiene un límite para los vegetales y otro para los no vegetales.", r`V;\ N`),
      paso("Ponemos un límite para cada línea.", r`200;\ 250`),
    ], "Cada clase de aceite tiene su capacidad de refino.")],
    [4, duda("aceites-cociente", "¿Por qué podemos multiplicar por la cantidad total?", [
      paso("Vemos que la cantidad total es positiva.", r`\textstyle\sum x_i > 0`),
      paso("Al multiplicar por un positivo, mantenemos el sentido de la desigualdad.", r`\textstyle\sum h_i x_i \ge 3 \textstyle\sum x_i`),
    ], "Así el cociente se convierte en una restricción lineal.")],
    [5, duda("aceites-negativo", "¿Por qué N1 tiene coeficiente negativo?", [
      paso("Restamos 3 a su dureza.", r`2 - 3 = -1`),
      paso("Vemos que es más blando que el mínimo y baja la dureza de la mezcla.", r`-1{,}0\,x_{N1}`),
    ], "Los aceites blandos restan; los duros suman.")],
    [6, duda("aceites-maxima", "¿Por qué la segunda es de ≤?", [
      paso("Escribimos que la dureza media no pase de 6.", r`\tfrac{\sum h_i x_i}{\sum x_i} \le 6`),
      paso("Multiplicamos y agrupamos como antes.", r`\textstyle\sum (h_i - 6)\,x_i \le 0`),
    ], "El máximo da una restricción de ≤; el mínimo, de ≥.")],
    [7, duda("aceites-signo", "¿Hace falta decir que no son negativas?", [
      paso("Recordamos que un modelo lineal admite valores negativos si no lo impedimos.", r`x_i \in \mathbb{R}`),
      paso("Añadimos la condición para que tengan sentido.", r`x_i \ge 0`),
    ], "No se pueden usar toneladas negativas.")],
  ]),
  // ── Cuatro versiones en tres semanas ───────────────────────────────────
  ejercicio(3, "versiones", [
    [1, duda("versiones-stock", "¿Por qué usamos el stock como variable?", [
      paso("Vemos que el coste depende del stock que queda cada semana.", r`h_i\,I_{it}`),
      paso("Lo definimos como variable para escribir el coste y el balance.", r`I_{it} \ge 0`),
    ], "El stock enlaza las semanas entre sí.")],
    [2, duda("versiones-coste", "¿Por qué no aparece el coste de fabricar?", [
      paso("Leemos el enunciado: solo da el coste de mantener.", r`h_i`),
      paso("Como servimos toda la demanda, lo fabricado en total no cambia.", r`\textstyle\sum x = \textstyle\sum d`),
    ], "Con coste de fabricar constante, solo importa cuándo se fabrica.")],
    [3, duda("versiones-balance", "¿Cómo obliga el balance a servir la demanda?", [
      paso("Escribimos el balance.", r`I_{it} = I_{i,t-1} + x_{it} - d_{it}`),
      paso("Como pedimos stock no negativo, lo que hay debe cubrir la demanda.", r`I_{it} \ge 0`),
    ], "No hace falta otra restricción de demanda.")],
    [4, duda("versiones-capacidad", "¿Qué es k_i?", [
      paso("Leemos las horas de máquina por unidad de cada versión.", r`k_i`),
      paso("Sumamos para todas y comparamos con las horas de la semana.", r`\textstyle\sum k_i\,x_{it} \le K_t`),
    ], "Es la restricción de capacidad semanal.")],
    [5, duda("versiones-crecen", "¿Por qué empieza en t = 2?", [
      paso("Comparamos cada semana con la anterior.", r`x_{it} \le x_{i,t-1}`),
      paso("Empezamos en t = 2 porque la primera semana no tiene anterior.", r`t = 2, 3`),
    ], "La condición se escribe para cada par de semanas seguidas.")],
    [6, duda("versiones-doble", "¿Por qué i solo llega a 3?", [
      paso("Comparamos cada versión con la siguiente.", r`x_{it} \le 2\,x_{i+1,t}`),
      paso("Paramos en i = 3 porque la cuarta no tiene siguiente.", r`i = 1, 2, 3`),
    ], "Hay tres parejas de versiones seguidas.")],
  ]),
  // ── Transporte con recargo o descuento ─────────────────────────────────
  ejercicio(4, "transporte", [
    [1, duda("transporte-objetivo", "¿Por qué una suma doble?", [
      paso("Recorremos todos los almacenes con i y todos los clientes con j.", r`i = 1, \ldots, N;\ j = 1, \ldots, M`),
      paso("Sumamos el coste de cada ruta.", r`\textstyle\sum_i \textstyle\sum_j c_{ij}\,x_{ij}`),
    ], "Hay una variable por cada pareja almacén–cliente.")],
    [2, duda("transporte-signos", "¿Por qué ≤ en los almacenes y ≥ en los clientes?", [
      paso("En cada almacén limitamos lo enviado a lo que tiene.", r`\le k_i`),
      paso("A cada cliente le exigimos recibir al menos lo que pide.", r`\ge d_j`),
    ], "Oferta limita por arriba; demanda, por abajo.")],
    [3, duda("transporte-partir", "¿Por qué partimos el envío en dos?", [
      paso("Vemos que el coste por unidad cambia según la cantidad.", r`1{,}1\,c;\ c`),
      paso("Separamos cada tramo en su variable.", r`x = a + g`),
    ], "Cada parte lleva su coste y la binaria dice cuál se usa.")],
    [4, duda("transporte-u1", "¿Por qué U − 1?", [
      paso("Con recargo enviamos menos de U: como mucho U − 1, al ser enteros.", r`a \le U - 1`),
      paso("Con y = 1 la anulamos multiplicando por 1 − y.", r`a \le (U - 1)(1 - y)`),
    ], "Con enteros, menos de U es lo mismo que U − 1 o menos.")],
    [5, duda("transporte-11", "¿Por qué 1,1?", [
      paso("Leemos que el recargo es del 10 %.", r`c + 0{,}1\,c`),
      paso("Multiplicamos la parte con recargo por 1,1.", r`1{,}1\,a`),
    ], "Cada tramo paga su precio en el objetivo.")],
    [6, duda("transporte-descuento", "¿Por qué con descuento hace falta la binaria?", [
      paso("Vemos que la segunda parte es la barata.", r`0{,}9\,c < c`),
      paso("Sin binaria, vemos que el solver la usaría antes de llenar la primera.", r`a \ge U\,y`),
    ], "La binaria solo deja usar g cuando a ya llega a U.")],
    [7, duda("transporte-09", "¿Por qué 0,9 solo en g?", [
      paso("Leemos que el descuento es para las unidades que pasan de U.", r`g`),
      paso("Multiplicamos esa parte por 0,9.", r`a + 0{,}9\,g`),
    ], "Las primeras U unidades pagan el precio normal.")],
  ]),
  // ── Piezas de mármol ───────────────────────────────────────────────────
  ejercicio(5, "marmol", [
    [1, duda("marmol-contar", "¿Por qué sumar binarias cuenta bloques?", [
      paso("Damos a y_j el valor 1 si se usa el bloque j.", r`y_j \in \{0, 1\}`),
      paso("Al sumarlas contamos los unos.", r`\textstyle\sum y_j`),
    ], "La suma de binarias es el número de bloques usados.")],
    [2, duda("marmol-largo", "¿Por qué L · y_j?", [
      paso("Con y_j = 1 limitamos el corte al largo del bloque.", r`\le L`),
      paso("Con y_j = 0 obligamos a no cortar nada.", r`\le 0`),
    ], "La misma restricción limita el largo y une x con y.")],
    [3, duda("marmol-demanda", "¿Por qué ≥ y no =?", [
      paso("Exigimos al menos las piezas pedidas.", r`\ge d_i`),
      paso("Aceptamos que sobre alguna pieza: lo que minimizamos son los bloques.", r`\min \textstyle\sum y_j`),
    ], "Sobrar piezas no es un problema; quedarse corto, sí.")],
    [4, duda("marmol-orden", "¿Para qué ordenar los bloques?", [
      paso("Vemos que hay muchas soluciones iguales cambiando qué bloques se usan.", r`y = (1,0,1) \sim (1,1,0)`),
      paso("Obligamos a usar primero los primeros.", r`y_{j+1} \le y_j`),
    ], "Quita soluciones repetidas y acelera el solver.")],
    [5, duda("marmol-w", "¿Qué hace w_j?", [
      paso("Damos a w_j el valor 1 solo si sale alguna pieza del tipo 3.", r`x_{3j} \ge w_j`),
      paso("Si no hay del tipo 3, obligamos a w_j = 0.", r`x_{3j} = 0 \Rightarrow w_j = 0`),
    ], "w_j detecta los bloques sin piezas del tipo 3.")],
    [6, duda("marmol-igual", "¿Cómo obligan dos desigualdades a la igualdad?", [
      paso("Con w = 0 escribimos las dos diferencias menores o iguales que 0.", r`x_1 - x_2 \le 0;\ x_2 - x_1 \le 0`),
      paso("Juntas, concluimos que deben ser iguales.", r`x_1 = x_2`),
    ], "Con w = 1, M las deja sin efecto.")],
  ]),
  // ── El máximo de las plantas ───────────────────────────────────────────
  ejercicio(6, "maxplanta", [
    [1, duda("maxplanta-u", "¿Por qué una variable nueva?", [
      paso("Vemos que el máximo de varias variables no es lineal.", r`\max(x_1, \ldots, x_{10})`),
      paso("Lo sustituimos por u con restricciones lineales.", r`\max u`),
    ], "Una variable auxiliar convierte el máximo en un modelo lineal.")],
    [2, duda("maxplanta-sube", "¿Por qué u ≥ x_j no basta?", [
      paso("Escribimos que u está por encima de todas.", r`u \ge x_j`),
      paso("Al maximizar u, vemos que nada la frena por arriba.", r`u \to \infty`),
    ], "Hace falta una restricción que la ate a una planta.")],
    [3, duda("maxplanta-m", "¿Cómo anula M la restricción?", [
      paso("Con y_j = 0 sumamos M, un número enorme.", r`u \le x_j + M`),
      paso("Así comprobamos que no limita nada.", r`\text{siempre se cumple}`),
    ], "Con y_j = 1, M desaparece y u queda por debajo de x_j.")],
    [4, duda("maxplanta-una", "¿Por qué el solver elige la planta que más gana?", [
      paso("Vemos que u queda por debajo de la planta elegida.", r`u \le x_k`),
      paso("Para hacer u lo mayor posible, elegimos la de x más grande.", r`k = \arg\max x_j`),
    ], "Maximizar u lleva a elegir la planta con mayor beneficio.")],
  ]),
  // ── Máximo de una estación frente al mínimo de otra ────────────────────
  ejercicio(7, "estaciones", [
    [1, duda("estaciones-obj", "¿Por qué b_ij?", [
      paso("Leemos el beneficio de cada modelo en cada estación.", r`b_{ij}`),
      paso("Lo multiplicamos por las unidades y sumamos.", r`\textstyle\sum\sum b_{ij}\,x_{ij}`),
    ], "Es el beneficio total del plan.")],
    [2, duda("estaciones-minutos", "¿De dónde sale 2100?", [
      paso("Leemos que cada estación trabaja 35 h.", r`35 \text{ h}`),
      paso("Pasamos a minutos.", r`35 \cdot 60 = 2\,100`),
    ], "Los tiempos están en minutos, así que la capacidad también.")],
    [3, duda("estaciones-acotar", "¿Por qué aquí basta con acotar?", [
      paso("Vemos que la condición pide que el máximo sea pequeño y el mínimo grande.", r`\max \le 2 \min`),
      paso("Si cumplimos u ≤ 2v con u arriba y v abajo, se cumple con los reales.", r`\max \le u \le 2v \le 2 \min`),
    ], "Cuando la condición empuja en el sentido de las cotas, no hacen falta binarias.")],
    [4, duda("estaciones-disyuncion", "¿Por qué ahora hace falta una disyunción?", [
      paso("Vemos que ahora pedimos que el máximo sea grande.", r`\max \ge 4 \min`),
      paso("Nos basta con que se cumpla para alguna pareja, no para todas.", r`\text{alguna } (i, k)`),
    ], "Un máximo que debe ser grande obliga a elegir quién lo da.")],
    [5, duda("estaciones-800", "¿Por qué M = 800?", [
      paso("Vemos que como mucho se fabrican 200 de cada modelo.", r`x \le 200`),
      paso("Multiplicamos por 4, el mayor valor del lado derecho.", r`4 \cdot 200 = 800`),
    ], "M debe anular la restricción en el peor caso.")],
  ]),
  // ── Dureza entre 3 y 6 o menor que 2 ───────────────────────────────────
  ejercicio(8, "dureza", [
    [1, duda("dureza-zonas", "¿Por qué una binaria?", [
      paso("Vemos que la dureza puede estar en dos zonas separadas.", r`[3;\ 6] \text{ o } < 2`),
      paso("Con una binaria elegimos cuál de las dos rige.", r`y \in \{0, 1\}`),
    ], "Una región en dos trozos no es lineal; la binaria elige el trozo.")],
    [2, duda("dureza-signo", "¿Por qué en la de ≥ restamos M?", [
      paso("Para anular una de ≥ bajamos el lado derecho mucho.", r`\ge -M`),
      paso("Para anular una de ≤ lo subimos mucho.", r`\le M`),
    ], "M siempre se pone del lado que hace la restricción más fácil.")],
    [3, duda("dureza-nueva", "¿Por qué 1 − y?", [
      paso("Queremos que rija con y = 1.", r`1 - 1 = 0`),
      paso("Con y = 0 sumamos M y la anulamos.", r`\le M`),
    ], "Cada zona se activa con un valor distinto de la binaria.")],
    [4, duda("dureza-m", "¿De dónde sale 3060?", [
      paso("Tomamos la mayor diferencia de durezas posible.", r`8{,}8 - 2 = 6{,}8`),
      paso("La multiplicamos por la cantidad máxima de mezcla.", r`6{,}8 \cdot 450 = 3\,060`),
    ], "M debe superar cualquier valor que puedan tomar las sumas.")],
  ]),
  // ── Si A ≥ 10, B ≤ 5 ───────────────────────────────────────────────────
  ejercicio(9, "palets", [
    [1, duda("palets-delta1", "¿Por qué hacen falta dos restricciones para δ1?", [
      paso("Con la primera impedimos δ1 = 1 si x es menor que 10.", r`x \ge 10\,\delta_1`),
      paso("Con la segunda obligamos a δ1 = 1 si x llega a 10.", r`x \le 9 + M_1\,\delta_1`),
    ], "Así δ1 vale 1 exactamente cuando x es 10 o más.")],
    [2, duda("palets-delta2", "¿Por qué y ≥ 6(1 − δ2)?", [
      paso("Con δ2 = 0 obligamos a que y sea al menos 6.", r`y \ge 6`),
      paso("Con δ2 = 1 nos queda y ≥ 0, que no limita.", r`y \ge 0`),
    ], "Así δ2 vale 1 justo cuando y es 5 o menos.")],
    [3, duda("palets-implica", "¿Por qué δ1 ≤ δ2 es una implicación?", [
      paso("Probamos δ1 = 1: obliga a δ2 = 1.", r`1 \le \delta_2`),
      paso("Probamos δ1 = 0: δ2 queda libre.", r`0 \le \delta_2`),
    ], "Una desigualdad entre binarias expresa «si… entonces».")],
    [4, duda("palets-casos", "¿Por qué los otros tres casos están permitidos?", [
      paso("Comprobamos los cuatro pares de valores.", r`(0;0);\ (0;1);\ (1;1)`),
      paso("Vemos que solo (1; 0) incumple δ1 ≤ δ2.", r`1 \le 0 \ \text{no}`),
    ], "La implicación solo prohíbe el caso «sí A, no B».")],
  ]),
  // ── Exactamente 5 de X ─────────────────────────────────────────────────
  ejercicio(10, "exacto5", [
    [1, duda("exacto5-e", "¿Cómo fija e = 1 el valor 5?", [
      paso("Con e = 1 escribimos x ≤ 5 y x ≥ 5.", r`x \le 5;\ x \ge 5`),
      paso("Juntas, nos obligan a x = 5.", r`x = 5`),
    ], "Con e = 0 las dos se relajan.")],
    [2, duda("exacto5-w", "¿Para qué otra binaria w?", [
      paso("Vemos que, si e = 0, x debe estar por debajo o por encima de 5.", r`x \le 4 \text{ o } x \ge 6`),
      paso("Usamos w para elegir uno de los dos lados.", r`w = 0;\ w = 1`),
    ], "Excluir un valor también es una disyunción.")],
    [3, duda("exacto5-ab", "¿Por qué y ≥ a?", [
      paso("Si a = 1, obligamos a fabricar al menos una unidad de Y.", r`y \ge 1`),
      paso("Y si a = 0, con y ≤ M · 0 impedimos fabricar.", r`y \le 0`),
    ], "Así a vale 1 exactamente cuando se fabrica Y.")],
    [4, duda("exacto5-uno", "¿Por qué a + b ≤ 2 − e?", [
      paso("Con e = 1 limitamos la suma a 1: no los dos.", r`a + b \le 1`),
      paso("Con e = 0 la dejamos en 2, que no limita.", r`a + b \le 2`),
    ], "Junto con a + b ≥ e, obliga a exactamente uno cuando e = 1.")],
  ]),
  // ── Al menos 7 de 10 ───────────────────────────────────────────────────
  ejercicio(11, "siete", [
    [1, duda("siete-binaria", "¿Qué decide cada y_i?", [
      paso("Damos a y_i el valor 1 si exigimos la restricción i.", r`y_i = 1`),
      paso("Y 0 si la dejamos sin efecto.", r`y_i = 0`),
    ], "Hay una binaria por restricción.")],
    [2, duda("siete-mi", "¿Por qué cada restricción tiene su propia M?", [
      paso("Vemos que cada lado izquierdo puede llegar a valores distintos.", r`\textstyle\sum_j a_{ij}\,x_j`),
      paso("Elegimos para cada una la M justa que la anula.", r`M_i`),
    ], "Una M ajustada a cada restricción hace el modelo más estable.")],
    [3, duda("siete-suma", "¿Por qué ≥ 7 y no = 7?", [
      paso("Pedimos al menos siete restricciones.", r`\textstyle\sum y_i \ge 7`),
      paso("Si cumplimos más, también vale.", r`8;\ 9;\ 10`),
    ], "El enunciado pide al menos siete, no exactamente siete.")],
  ]),
  // ── Cerca de 3 o de −3 ─────────────────────────────────────────────────
  ejercicio(12, "cerca", [
    [1, duda("cerca-d", "¿Por qué minimizamos d?", [
      paso("Queremos x lo más cerca posible de 3 o de −3.", r`\min(|x - 3|;\ |x + 3|)`),
      paso("Usamos d para medir esa distancia.", r`\min d`),
    ], "d es la distancia al objetivo más cercano.")],
    [2, duda("cerca-abs", "¿Por qué dos desigualdades para un valor absoluto?", [
      paso("Escribimos el valor absoluto como el mayor de dos números.", r`|x - 3| = \max(x - 3;\ 3 - x)`),
      paso("Ponemos d por encima de los dos.", r`d \ge x - 3;\ d \ge 3 - x`),
    ], "Al minimizar, d baja hasta el valor absoluto.")],
    [3, duda("cerca-elige", "¿Cómo elige el solver entre 3 y −3?", [
      paso("Probamos y = 0 y y = 1.", r`|x - 3|;\ |x + 3|`),
      paso("Nos quedamos con el que da la d más pequeña.", r`\min d`),
    ], "Minimizar d lleva al valor más cercano.")],
    [4, duda("cerca-leccion", "¿Por qué d ≥ 0?", [
      paso("Recordamos que una distancia no es negativa.", r`d \ge 0`),
      paso("Lo añadimos como condición de signo.", r`y \in \{0, 1\}`),
    ], "Las variables llevan su condición de signo o de binaria.")],
  ]),
  // ── Menor número de piezas con retraso ─────────────────────────────────
  ejercicio(13, "retraso", [
    [1, duda("retraso-r", "¿Qué es r_i?", [
      paso("Damos a r_i el valor 1 si la pieza i llega tarde.", r`r_i \in \{0, 1\}`),
      paso("Sumamos para contar las retrasadas.", r`\textstyle\sum r_i`),
    ], "Contar retrasos es sumar binarias.")],
    [2, duda("retraso-fin", "¿Por qué x_i + p_i?", [
      paso("Damos a x_i el instante en que empieza la pieza.", r`x_i`),
      paso("Sumamos su duración para obtener cuándo acaba.", r`x_i + p_i`),
    ], "El fin es el inicio más la duración.")],
    [3, duda("retraso-antes", "¿Por qué M · y_ij en la primera?", [
      paso("Con y_ij = 0 obligamos a que i acabe antes de que empiece j.", r`x_i + p_i \le x_j`),
      paso("Con y_ij = 1 la anulamos.", r`\le x_j + M`),
    ], "Cada pareja tiene dos órdenes posibles; la binaria elige uno.")],
    [4, duda("retraso-solapan", "¿Por qué solo para i < j?", [
      paso("Escribimos cada pareja una vez.", r`j = i + 1, \ldots, N`),
      paso("Con las dos desigualdades ya cubrimos los dos órdenes.", r`i \to j \text{ o } j \to i`),
    ], "Escribirla también para j < i repetiría las mismas restricciones.")],
    [5, duda("retraso-m", "¿Por qué M es la suma de duraciones?", [
      paso("Vemos que ninguna pieza acaba después de hacerlas todas.", r`C_i \le \textstyle\sum p_i`),
      paso("Usamos esa cota como M.", r`M = \textstyle\sum p_i`),
    ], "Es la M más pequeña que sigue anulando las restricciones.")],
  ]),
  // ── Programación por metas ─────────────────────────────────────────────
  ejercicio(14, "metas", [
    [1, duda("metas-duras", "¿Qué diferencia una restricción dura de una meta?", [
      paso("Vemos que las duras no se pueden incumplir.", r`2x_1 + 3x_2 \le 600`),
      paso("Las metas sí, pero pagamos su desviación.", r`n;\ p`),
    ], "Las duras son límites; las metas, objetivos con tolerancia.")],
    [2, duda("metas-np", "¿Por qué n suma y p resta?", [
      paso("Si nos quedamos cortos, n completa lo que falta.", r`x_1 + x_2 + n_1 = 150`),
      paso("Si nos pasamos, p quita lo que sobra.", r`x_1 + x_2 - p_1 = 150`),
    ], "Con las dos, la meta se escribe siempre como igualdad.")],
    [3, duda("metas-pasar", "¿Por qué pasamos x₂ a la izquierda?", [
      paso("Leemos la meta 3: x₁ debe superar en 75 a la mitad de x₂.", r`x_1 \ge 75 + \tfrac{1}{2}\,x_2`),
      paso("Dejamos las variables a la izquierda y el número a la derecha.", r`x_1 - \tfrac{1}{2}\,x_2 = 75`),
    ], "Así la meta queda con un valor fijo como objetivo.")],
    [4, duda("metas-mala", "¿Por qué solo penalizamos una desviación?", [
      paso("Vemos que, en una meta de «al menos», pasarse no es malo.", r`p_1 \text{ libre}`),
      paso("Solo castigamos quedarnos cortos.", r`n_1`),
    ], "Cada meta penaliza solo la desviación que la incumple.")],
    [5, duda("metas-dividir", "¿Por qué dividimos entre la meta?", [
      paso("Vemos que las metas tienen tamaños distintos: 150 y 75.", r`150;\ 75`),
      paso("Dividimos para comparar desviaciones en proporción.", r`\tfrac{n_3}{75}`),
    ], "Así una unidad de desviación pesa según el tamaño de su meta.")],
    [6, duda("metas-cero", "¿Por qué z = 0 es el óptimo?", [
      paso("Vemos que el objetivo es una suma de desviaciones no negativas.", r`z \ge 0`),
      paso("Encontramos un plan que cumple todo, con todas a 0.", r`z = 0`),
    ], "No se puede bajar de 0, así que ese plan es óptimo.")],
  ]),
  // ── Salida del solver ──────────────────────────────────────────────────
  ejercicio(15, "solver", [
    [1, duda("solver-rango", "¿Por qué miramos el rango antes de usar el precio sombra?", [
      paso("Recordamos que el precio sombra solo vale dentro de su rango.", r`6 \le b \le 9`),
      paso("Comprobamos que 7 está dentro.", r`6 \le 7 \le 9`),
    ], "Fuera del rango, el precio sombra cambia.")],
    [2, duda("solver-sube", "¿Por qué z sube 2?", [
      paso("Calculamos el cambio de horas.", r`14 - 12 = 2`),
      paso("Multiplicamos por el precio sombra.", r`1 \cdot 2 = 2`),
    ], "Cada hora de máquina más da 1 de beneficio.")],
    [3, duda("solver-holgura", "¿Por qué ampliar el mercado no cambia nada?", [
      paso("Vemos que la restricción tiene holgura: se usan 4 de 6.", r`4 < 6`),
      paso("Concluimos que ampliar un límite que no se alcanza no mejora el plan.", r`\lambda = 0`),
    ], "Una restricción con holgura tiene precio sombra 0.")],
  ]),
];
