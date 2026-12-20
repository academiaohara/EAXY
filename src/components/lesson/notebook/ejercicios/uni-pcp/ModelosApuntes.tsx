import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { LinearModel } from "../../primitives";
import { P } from "../../uni-pcp/dibujo";
import { lpFigure } from "./modelos-figuras";

/**
 * Problemas del Tema 1 (Modelos lineales) de Planificación y Control de la Producción. Son problemas de examen de la
 * asignatura con el enunciado redactado de nuevo («Problemas de repaso; N») y dos propios que completan los tipos
 * (resolución gráfica con rango y lectura de un solver). Van ordenados por tipo de problema (`kind`); cada paso escribe
 * primero la ecuación en símbolos y después con los datos.
 */

const r = String.raw;
const GRAFICA = "Resolución gráfica y precio sombra";
const PLANTEAR = "Plantear el modelo";
const CLASICOS = "Modelos clásicos con condiciones";
const BINARIAS = "Binarias: máximos, mínimos y valores absolutos";
const LOGICA = "Disyunciones y condiciones lógicas";
const METAS = "Programación por metas y solver";

export const MODELOS_EXERCISES: ExerciseSpec[] = [
  // ── Resolución gráfica ─────────────────────────────────────────────────
  {
    title: "Mínimo gráfico y precio sombra de una restricción",
    level: "medio",
    lesson: 2,
    source: "Problemas de repaso; 1",
    kind: GRAFICA,
    statement: (
      <>
        <p>Dado el modelo</p>
        <LinearModel
          sense="min"
          objective={r`-2x_1 + x_2`}
          constraints={[
            { tex: r`\tfrac{x_1}{3} + x_2 \ge 3` },
            { tex: r`\tfrac{x_1}{2} + x_2 \le 6` },
            { tex: r`\tfrac{x_1}{3} - x_2 \le \tfrac{1}{3}` },
            { tex: r`x_1,\ x_2 \ge 0` },
          ]}
        />
        <p>a) resuélvelo gráficamente;</p>
        <p>b) a la vista de la solución, deduce el precio sombra de la segunda restricción.</p>
      </>
    ),
    steps: [
      {
        part: "a) Solución gráfica",
        tex: r`\tfrac{x_1}{3} + x_2 = 3:\ (0;\,3),\ (9;\,0);\quad \tfrac{x_1}{2} + x_2 = 6:\ (0;\,6),\ (12;\,0);\quad x_2 = \tfrac{x_1 - 1}{3}:\ (1;\,0),\ (10;\,3)`,
        say: "Dibujamos cada recta con dos de sus puntos: los cortes con los ejes, o dos puntos cualesquiera en la tercera.",
      },
      {
        tex: r`(0;\,0):\ 0 \ge 3\ \text{no};\quad 0 \le 6\ \text{sí};\quad 0 \le \tfrac{1}{3}\ \text{sí}`,
        say: "Probamos el origen en cada una: la primera deja la región al otro lado; las otras dos, del lado del origen.",
      },
      {
        tex: r`\vec c = (-2;\,1) \;\Rightarrow\; \text{se minimiza: hacia } (2;\,-1)`,
        say: "Al minimizar empujamos la recta de nivel en sentido contrario al vector del objetivo: hacia la derecha y hacia abajo.",
      },
      {
        tex: r`\begin{cases} \tfrac{x_1}{2} + x_2 = 6 \\ \tfrac{x_1}{3} - x_2 = \tfrac{1}{3} \end{cases} \;\Rightarrow\; \tfrac{5}{6}\,x_1 = \tfrac{19}{3} \;\Rightarrow\; x_1 = \tfrac{38}{5},\ x_2 = \tfrac{11}{5}`,
        say: "El último vértice que toca es el corte de la segunda y la tercera restricción: sumamos las dos ecuaciones para eliminar x₂.",
      },
      {
        tex: r`z^* = -2\cdot\tfrac{38}{5} + \tfrac{11}{5} = -\tfrac{65}{5} = -13`,
        say: "Calculamos el valor del objetivo en ese vértice.",
        fig: { from: 0 },
      },
      {
        part: "b) Precio sombra de la segunda restricción",
        tex: r`\tfrac{x_1}{2} + x_2 \le 7`,
        say: "Subimos en una unidad el término de la derecha de la segunda restricción.",
      },
      {
        tex: r`\begin{cases} \tfrac{x_1}{2} + x_2 = 7 \\ \tfrac{x_1}{3} - x_2 = \tfrac{1}{3} \end{cases} \;\Rightarrow\; x_1 = \tfrac{44}{5},\ x_2 = \tfrac{13}{5};\quad z' = -\tfrac{88}{5} + \tfrac{13}{5} = -15`,
        say: "El óptimo sigue en el corte de las mismas dos rectas: lo recalculamos y evaluamos el objetivo.",
      },
      {
        tex: r`\lambda_2 = z' - z^* = -15 - (-13) = -2`,
        say: "El precio sombra es lo que cambia el objetivo: baja 2 unidades, que en un problema de minimizar es mejorar.",
        fig: { from: 5 },
      },
    ],
    answer: "Óptimo (38/5; 11/5) con z = −13; precio sombra −2",
    answerTex: r`x^* = \left(\tfrac{38}{5};\ \tfrac{11}{5}\right),\ z^* = -13;\quad \lambda_2 = -2`,
  },
  {
    title: "Máximo gráfico, precio sombra y rango",
    level: "medio",
    lesson: 2,
    kind: GRAFICA,
    statement: (
      <>
        <p>Un taller fabrica x unidades de un producto y otras y de otro. El modelo de su plan es</p>
        <LinearModel
          sense="max"
          objective="30x + 20y"
          constraints={[
            { tex: r`5x + 2y \le 140`, note: "horas de horno" },
            { tex: r`x + 2y \le 80`, note: "horas de montaje" },
            { tex: r`x,\ y \ge 0` },
          ]}
        />
        <p>a) Resuélvelo gráficamente.</p>
        <p>b) ¿Cuál es el precio sombra de la restricción del horno?</p>
        <p>c) ¿Entre qué valores puede moverse el 140 sin que cambie ese precio sombra?</p>
      </>
    ),
    steps: [
      {
        part: "a) Solución gráfica",
        tex: r`5x + 2y = 140:\ (0;\,70),\ (28;\,0);\quad x + 2y = 80:\ (0;\,40),\ (80;\,0)`,
        say: "Dibujamos las dos rectas con sus cortes con los ejes.",
      },
      {
        tex: r`(0;\,0):\ 0 \le 140,\ 0 \le 80`,
        say: "El origen cumple las dos: la región es la parte de abajo a la izquierda de ambas.",
      },
      {
        tex: r`\vec c = (30;\,20)`,
        say: "Se maximiza: empujamos la recta de nivel en el sentido del vector, hacia arriba y a la derecha.",
      },
      {
        tex: r`\begin{cases} 5x + 2y = 140 \\ x + 2y = 80 \end{cases} \;\Rightarrow\; 4x = 60 \;\Rightarrow\; x = 15,\ y = 32{,}5`,
        say: "El último vértice que toca es el corte de las dos restricciones: restamos una ecuación de la otra.",
      },
      {
        tex: r`z^* = 30\cdot 15 + 20\cdot 32{,}5 = 450 + 650 = 1\,100`,
        say: "Lo comprobamos con los otros vértices: (28; 0) da 840 y (0; 40) da 800.",
        fig: { from: 0 },
      },
      {
        part: "b) Precio sombra del horno",
        tex: r`\begin{cases} 5x + 2y = 141 \\ x + 2y = 80 \end{cases} \;\Rightarrow\; x = 15{,}25,\ y = 32{,}375;\quad z' = 1\,105`,
        say: "Con una hora más de horno el vértice se desplaza; recalculamos el objetivo.",
      },
      {
        tex: r`\lambda_1 = z' - z^* = 1\,105 - 1\,100 = 5`,
        say: "Cada hora de horno de más aumenta el beneficio en 5.",
        fig: { from: 5 },
      },
      {
        part: "c) Rango del término de la derecha",
        tex: r`(0;\,40):\ c = 5\cdot 0 + 2\cdot 40 = 80;\quad (80;\,0):\ c = 5\cdot 80 + 2\cdot 0 = 400`,
        say: "El vértice resbala por la recta del montaje; el precio vale hasta que llega a sus extremos sobre los ejes. Allí calculamos el término de la derecha.",
        fig: { from: 7 },
      },
    ],
    answer: "Óptimo (15; 32,5) con z = 1 100; precio sombra 5; el 140 puede ir de 80 a 400",
    answerTex: r`(15;\ 32{,}5),\ z^* = 1\,100;\quad \lambda_1 = 5;\quad 80 \le c_1 \le 400`,
  },

  // ── Plantear el modelo ────────────────────────────────────────────────
  {
    title: "Mezcla de aceites con dureza entre 3 y 6",
    level: "medio",
    lesson: 1,
    source: "Problemas de repaso; 2",
    kind: PLANTEAR,
    statement: (
      <>
        <p>
          Una empresa vende a 150 000 €/t un aceite especial que obtiene mezclando cinco aceites refinados: dos vegetales (V1, V2) y tres no vegetales (N1, N2,
          N3). El próximo mes puede refinar como mucho 200 t de aceite vegetal y 250 t de no vegetal. La dureza de la mezcla debe estar entre 3 y 6 (es la media
          ponderada de las durezas).
        </p>
        <p>Coste (€/t): V1 110 000; V2 120 000; N1 130 000; N2 110 000; N3 115 000. Dureza: V1 8,8; V2 6,1; N1 2,0; N2 4,2; N3 5,0.</p>
        <p>Plantea el modelo lineal que decide cuánto usar de cada aceite, indicando antes las variables de decisión.</p>
      </>
    ),
    steps: [
      {
        tex: r`x_i = \text{toneladas del aceite } i \text{ en la mezcla},\ i \in \{V1, V2, N1, N2, N3\}`,
        say: "Las variables: cuánto se usa de cada aceite. Lo que se vende es la suma, porque la mezcla no pierde masa.",
      },
      {
        tex: r`\max\ z = \sum_i (150\,000 - c_i)\,x_i = 40\,000\,x_{V1} + 30\,000\,x_{V2} + 20\,000\,x_{N1} + 40\,000\,x_{N2} + 35\,000\,x_{N3}`,
        say: "El beneficio de cada tonelada es el precio de venta menos su coste.",
      },
      {
        tex: r`x_{V1} + x_{V2} \le 200;\quad x_{N1} + x_{N2} + x_{N3} \le 250`,
        say: "Capacidad de refino de cada clase de aceite.",
      },
      {
        tex: r`\frac{\sum_i h_i\,x_i}{\sum_i x_i} \ge 3 \;\Rightarrow\; \sum_i (h_i - 3)\,x_i \ge 0`,
        say: "La dureza mínima es un cociente: multiplicamos por la cantidad total, que es positiva, y agrupamos.",
      },
      {
        tex: r`5{,}8\,x_{V1} + 3{,}1\,x_{V2} - 1{,}0\,x_{N1} + 1{,}2\,x_{N2} + 2{,}0\,x_{N3} \ge 0`,
        say: "Restamos 3 a cada dureza.",
      },
      {
        tex: r`\sum_i (h_i - 6)\,x_i \le 0:\quad 2{,}8\,x_{V1} + 0{,}1\,x_{V2} - 4{,}0\,x_{N1} - 1{,}8\,x_{N2} - 1{,}0\,x_{N3} \le 0`,
        say: "Lo mismo con la dureza máxima: restamos 6 a cada dureza.",
      },
      {
        tex: r`x_i \ge 0`,
        say: "Las cantidades no pueden ser negativas.",
      },
    ],
    answer: "max Σ(150 000 − c_i)x_i con refino ≤ 200 y ≤ 250, Σ(h_i − 3)x_i ≥ 0 y Σ(h_i − 6)x_i ≤ 0",
    answerTex: r`\max \sum_i (150\,000 - c_i)\,x_i;\quad \sum_i (h_i - 3)\,x_i \ge 0;\quad \sum_i (h_i - 6)\,x_i \le 0`,
  },
  {
    title: "Plan de cuatro versiones en tres semanas",
    level: "medio",
    lesson: 1,
    source: "Problemas de repaso; 3",
    kind: PLANTEAR,
    statement: (
      <>
        <p>
          Una empresa fabrica 4 versiones de un producto en una máquina y quiere decidir las cantidades x<sub>it</sub> de la versión i en la semana t (t = 1, 2,
          3). Datos: I<sub>i0</sub> es el stock inicial; d<sub>it</sub> la demanda, que hay que servir; h<sub>i</sub> el coste de tener una unidad en stock una
          semana; k<sub>i</sub> las horas de máquina por unidad, y K<sub>t</sub> las horas disponibles cada semana. Además:
        </p>
        <p>— de cada versión, cada semana se fabrica como mucho lo mismo que la semana anterior;</p>
        <p>— cada semana, de la versión i (i = 1, 2, 3) no se fabrica más del doble que de la i + 1.</p>
        <p>Plantea el modelo lineal.</p>
      </>
    ),
    steps: [
      {
        tex: r`x_{it} \ge 0,\ I_{it} \ge 0:\quad i = 1, \dots, 4;\ t = 1, 2, 3`,
        say: "Además de lo que se fabrica, usamos el stock al final de cada semana como variable: con él se escribe el balance.",
      },
      {
        tex: r`\min\ z = \sum_{i=1}^{4} \sum_{t=1}^{3} h_i\,I_{it}`,
        say: "El único coste que da el enunciado es el de mantener stock.",
      },
      {
        tex: r`I_{it} = I_{i,t-1} + x_{it} - d_{it}`,
        say: "Balance de cada versión y semana. Como el stock no puede ser negativo, obliga a servir toda la demanda.",
      },
      {
        tex: r`\sum_{i=1}^{4} k_i\,x_{it} \le K_t\quad t = 1, 2, 3`,
        say: "Horas de máquina de cada semana.",
      },
      {
        tex: r`x_{it} \le x_{i,t-1}\quad t = 2, 3`,
        say: "Cantidades que no crecen de una semana a la siguiente.",
      },
      {
        tex: r`x_{it} \le 2\,x_{i+1,t}\quad i = 1, 2, 3`,
        say: "Cada versión, como mucho el doble que la siguiente en la misma semana.",
      },
    ],
    answer: "min Σ h_i I_it con balance de stock, capacidad semanal y las dos proporciones",
    answerTex: r`\min \sum h_i I_{it};\ I_{it} = I_{i,t-1} + x_{it} - d_{it};\ \sum_i k_i x_{it} \le K_t;\ x_{it} \le x_{i,t-1};\ x_{it} \le 2\,x_{i+1,t}`,
  },

  // ── Modelos clásicos con condiciones ──────────────────────────────────
  {
    title: "Transporte con recargo o descuento según la cantidad",
    level: "reto",
    lesson: 3,
    source: "Problemas de repaso; 4",
    kind: CLASICOS,
    statement: (
      <>
        <p>
          Una empresa tiene N almacenes, con k<sub>i</sub> unidades cada uno, para atender a M clientes que piden d<sub>j</sub> unidades. Enviar una unidad del
          almacén i al cliente j cuesta c<sub>ij</sub>.
        </p>
        <p>a) Plantea el modelo de transporte, con x<sub>ij</sub> las unidades enviadas de i a j.</p>
        <p>b) Si en una ruta se envían menos de U unidades, el coste unitario de toda la ruta sube un 10 %. ¿Qué cambia en el modelo?</p>
        <p>c) ¿Y si las primeras U unidades se pagan a c<sub>ij</sub> y las que pasan de U tienen un 10 % de descuento?</p>
      </>
    ),
    steps: [
      {
        part: "a) Modelo de transporte",
        tex: r`\min\ z = \sum_{i=1}^{N} \sum_{j=1}^{M} c_{ij}\,x_{ij}`,
        say: "El coste total de los envíos.",
      },
      {
        tex: r`\sum_{j=1}^{M} x_{ij} \le k_i\ \ (i = 1, \dots, N);\qquad \sum_{i=1}^{N} x_{ij} \ge d_j\ \ (j = 1, \dots, M);\qquad x_{ij} \ge 0 \text{ enteras}`,
        say: "Cada almacén no envía más de lo que tiene y cada cliente recibe lo que pide.",
      },
      {
        part: "b) Recargo si se envían menos de U",
        tex: r`x_{ij} = a_{ij} + g_{ij};\quad y_{ij} = 1 \text{ si la ruta lleva } U \text{ o más}`,
        say: "Partimos la cantidad en dos: a lo que va con recargo y g lo que va a precio normal. Una binaria dice en qué tramo está la ruta.",
      },
      {
        tex: r`a_{ij} \le (U - 1)\,(1 - y_{ij});\qquad U\,y_{ij} \le g_{ij} \le M_{ij}\,y_{ij}`,
        say: "Con y = 0 solo hay parte con recargo, y menos de U; con y = 1 solo hay parte normal, y al menos U. M es la menor entre k_i y d_j.",
      },
      {
        tex: r`\min\ z = \sum_i \sum_j c_{ij}\,(1{,}1\,a_{ij} + g_{ij})`,
        say: "En el objetivo, cada parte con su coste.",
      },
      {
        part: "c) Descuento a partir de U",
        tex: r`x_{ij} = a_{ij} + g_{ij};\quad a_{ij} \le U;\quad g_{ij} \le M_{ij}\,y_{ij};\quad a_{ij} \ge U\,y_{ij}`,
        say: "Ahora la parte barata es la segunda: sin binaria, el solver la llenaría antes que la primera. La binaria solo deja usar g si a ya está llena.",
      },
      {
        tex: r`\min\ z = \sum_i \sum_j c_{ij}\,(a_{ij} + 0{,}9\,g_{ij})`,
        say: "Las unidades que pasan de U, con el 10 % de descuento.",
      },
    ],
    answer: "Se parte cada envío en dos tramos con una binaria por ruta que decide qué tramo se usa",
    answerTex: r`x_{ij} = a_{ij} + g_{ij};\ \text{b) } a_{ij} \le (U-1)(1-y_{ij}),\ U y_{ij} \le g_{ij} \le M y_{ij};\ \text{c) } a_{ij} \le U,\ a_{ij} \ge U y_{ij},\ g_{ij} \le M y_{ij}`,
  },
  {
    title: "Piezas de mármol con el menor número de bloques",
    level: "reto",
    lesson: 3,
    source: "Problemas de repaso; 5",
    kind: CLASICOS,
    statement: (
      <>
        <p>
          Un taller corta piezas de mármol de bloques de L metros de largo (el ancho no importa). Tiene N bloques y debe obtener P tamaños de pieza, de largo l
          <sub>i</sub> &lt; L y demanda d<sub>i</sub> (i = 1, …, P), usando el menor número de bloques.
        </p>
        <p>a) Plantea el modelo, con y<sub>j</sub> = 1 si se usa el bloque j y x<sub>ij</sub> las piezas del tipo i que se sacan del bloque j.</p>
        <p>b) Añade una restricción para que los bloques se usen por orden, empezando por el primero.</p>
        <p>c) Si de un bloque no se saca ninguna pieza del tipo 3, el número de piezas del tipo 1 y del tipo 2 que se saquen de él debe ser el mismo. ¿Qué añades?</p>
      </>
    ),
    steps: [
      {
        part: "a) Modelo",
        tex: r`\min\ z = \sum_{j=1}^{N} y_j`,
        say: "Contamos los bloques que se usan.",
      },
      {
        tex: r`\sum_{i=1}^{P} l_i\,x_{ij} \le L\,y_j\quad j = 1, \dots, N`,
        say: "Lo que se corta de un bloque no pasa de su largo; si no se usa, no se corta nada.",
      },
      {
        tex: r`\sum_{j=1}^{N} x_{ij} \ge d_i\quad i = 1, \dots, P;\qquad x_{ij} \ge 0 \text{ enteras},\ y_j \in \{0, 1\}`,
        say: "Se obtienen todas las piezas pedidas de cada tamaño.",
      },
      {
        part: "b) Bloques por orden",
        tex: r`y_{j+1} \le y_j\quad j = 1, \dots, N - 1`,
        say: "Un bloque solo se usa si se ha usado el anterior.",
      },
      {
        part: "c) Sin piezas del tipo 3, tantas del 1 como del 2",
        tex: r`w_j = 0 \text{ si } x_{3j} = 0:\quad x_{3j} \ge w_j`,
        say: "Una binaria por bloque que solo puede valer 1 si del bloque sale alguna pieza del tipo 3.",
      },
      {
        tex: r`x_{1j} - x_{2j} \le M\,w_j;\qquad x_{2j} - x_{1j} \le M\,w_j;\qquad M = \left\lfloor \tfrac{L}{\min(l_1,\,l_2)} \right\rfloor`,
        say: "Con w = 0 las dos desigualdades obligan a la igualdad; con w = 1 quedan anuladas. M es lo más que puede salir de un bloque.",
      },
    ],
    answer: "min Σ y_j con largo ≤ L y_j y demanda servida; y_{j+1} ≤ y_j; x_3j ≥ w_j y |x_1j − x_2j| ≤ M w_j",
    answerTex: r`\min \sum y_j;\ \sum_i l_i x_{ij} \le L y_j;\ \sum_j x_{ij} \ge d_i;\ y_{j+1} \le y_j;\ x_{3j} \ge w_j,\ |x_{1j} - x_{2j}| \le M w_j`,
  },

  // ── Binarias: máximos, mínimos y valores absolutos ────────────────────
  {
    title: "Que la planta que más gane, gane lo máximo",
    level: "medio",
    lesson: 4,
    source: "Problemas de repaso; 6",
    kind: BINARIAS,
    statement: (
      <>
        <p>
          En un modelo, las variables x<sub>j</sub> (j = 1, …, 10) son los beneficios de las 10 plantas de una empresa. En lugar de maximizar la suma, se quiere
          maximizar el beneficio de la planta que más gane: max (máx x<sub>j</sub>). Llamando u a ese beneficio máximo, escribe la función objetivo y las
          restricciones que hay que añadir.
        </p>
      </>
    ),
    steps: [
      {
        tex: r`\max\ u`,
        say: "El objetivo es la nueva variable.",
      },
      {
        tex: r`u \ge x_j\quad j = 1, \dots, 10`,
        say: "Por definición, el máximo está por encima de todos. Pero al maximizar u, esto no la frena: subiría sin límite.",
      },
      {
        tex: r`u \le x_j + M\,(1 - y_j)\quad j = 1, \dots, 10`,
        say: "Hay que obligarla a quedarse por debajo de una de las plantas. Con y_j = 1 la j limita a u; con y_j = 0 la restricción se anula.",
      },
      {
        tex: r`\sum_{j=1}^{10} y_j = 1;\quad y_j \in \{0, 1\}`,
        say: "Se elige exactamente una planta. Al maximizar, el solver elige la que más gana, así que u acaba siendo el máximo.",
        note: "Al maximizar, las restricciones u ≥ x_j sobran: el solver ya sube u todo lo que puede.",
      },
    ],
    answer: "max u con u ≤ x_j + M(1 − y_j) y Σ y_j = 1",
    answerTex: r`\max u;\quad u \le x_j + M\,(1 - y_j);\quad \sum_j y_j = 1`,
  },
  {
    title: "El máximo de una estación frente al mínimo de otra",
    level: "reto",
    lesson: 4,
    source: "Problemas de repaso; 7",
    kind: BINARIAS,
    statement: (
      <>
        <p>
          Un taller fabrica 2 modelos de impresora (P1, P2) en 4 estaciones (WS1–WS4); cualquiera de ellas puede hacer los dos, con distinto tiempo t<sub>ij</sub>{" "}
          (min por unidad) y beneficio b<sub>ij</sub>. La próxima semana hay 35 h en cada estación y cada modelo tiene una demanda de 200 unidades.
        </p>
        <p>a) Plantea el modelo que maximiza el beneficio, con x<sub>ij</sub> las unidades de Pi en WSj (enteras).</p>
        <p>b) Añade que el máximo de cualquier modelo fabricado en WS2 sea como mucho el doble del mínimo fabricado en WS4.</p>
        <p>c) Partiendo de a), añade en cambio que ese máximo sea por lo menos cuatro veces el mínimo.</p>
      </>
    ),
    steps: [
      {
        part: "a) Modelo",
        tex: r`\max\ z = \sum_{i=1}^{2} \sum_{j=1}^{4} b_{ij}\,x_{ij}`,
        say: "Beneficio total.",
      },
      {
        tex: r`\sum_{i=1}^{2} t_{ij}\,x_{ij} \le 35\cdot 60 = 2\,100\ \ (j = 1, \dots, 4);\qquad \sum_{j=1}^{4} x_{ij} \le 200\ \ (i = 1, 2)`,
        say: "Minutos de cada estación y demanda de cada modelo. Las x son enteras y no negativas.",
      },
      {
        part: "b) Máximo en WS2 ≤ 2 · mínimo en WS4",
        tex: r`u \ge x_{i2};\quad v \le x_{i4}\ \ (i = 1, 2);\quad u \le 2\,v`,
        say: "u por encima de los dos de WS2 y v por debajo de los dos de WS4. Si u ≤ 2v se cumple con alguna pareja, se cumple con el máximo y el mínimo reales.",
        note: "Sin variables nuevas: x_i2 ≤ 2·x_k4 para las cuatro parejas (i, k).",
      },
      {
        part: "c) Máximo en WS2 ≥ 4 · mínimo en WS4",
        tex: r`\text{alguna pareja } (i, k):\ x_{i2} \ge 4\,x_{k4}`,
        say: "Ahora no basta con acotar: hay que encontrar un modelo en WS2 y otro en WS4 que cumplan la relación. Es una disyunción entre cuatro parejas.",
      },
      {
        tex: r`x_{i2} \ge 4\,x_{k4} - M\,(1 - y_{ik})\quad i, k = 1, 2;\qquad \sum_{i,k} y_{ik} \ge 1`,
        say: "Una binaria por pareja; al menos una debe cumplirse. M puede ser 4 · 200 = 800.",
      },
    ],
    answer: "b) u ≥ x_i2, v ≤ x_i4, u ≤ 2v; c) disyunción entre las cuatro parejas con Σ y_ik ≥ 1",
    answerTex: r`\text{b) } u \ge x_{i2},\ v \le x_{i4},\ u \le 2v;\quad \text{c) } x_{i2} \ge 4 x_{k4} - M(1 - y_{ik}),\ \sum y_{ik} \ge 1`,
  },

  // ── Disyunciones y condiciones lógicas ────────────────────────────────
  {
    title: "Dureza entre 3 y 6 o menor que 2",
    level: "medio",
    lesson: 5,
    source: "Problemas de repaso; 8",
    kind: LOGICA,
    statement: (
      <>
        <p>
          En el modelo de la mezcla de aceites (ejercicio «Mezcla de aceites con dureza entre 3 y 6»), la condición pasa a ser: la dureza debe estar entre 3 y 6,
          o bien ser menor que 2. ¿Qué restricciones y variables hay que cambiar o añadir?
        </p>
      </>
    ),
    steps: [
      {
        tex: r`y = 1 \text{ si se elige la dureza menor que } 2;\ y = 0 \text{ si se elige entre } 3 \text{ y } 6`,
        say: "Las dos zonas no se tocan: una binaria elige cuál rige.",
      },
      {
        tex: r`\sum_i (h_i - 3)\,x_i \ge -M\,y;\qquad \sum_i (h_i - 6)\,x_i \le M\,y`,
        say: "Las dos restricciones de antes se anulan cuando y = 1. En la de ≥ se resta M; en la de ≤ se suma.",
      },
      {
        tex: r`\sum_i (h_i - 2)\,x_i \le M\,(1 - y)`,
        say: "La nueva rige solo cuando y = 1.",
        note: "Con «menor que 2» estricto, en la práctica se usa ≤ 2 (o 2 menos un número muy pequeño).",
      },
      {
        tex: r`M = (8{,}8 - 2)\cdot 450 = 3\,060`,
        say: "M debe superar cualquier valor posible de esas sumas: la mayor diferencia de durezas por la cantidad máxima, 450 t.",
      },
    ],
    answer: "Binaria y: Σ(h_i − 3)x_i ≥ −My, Σ(h_i − 6)x_i ≤ My y Σ(h_i − 2)x_i ≤ M(1 − y)",
    answerTex: r`\sum (h_i - 3)x_i \ge -M y;\ \sum (h_i - 6)x_i \le M y;\ \sum (h_i - 2)x_i \le M(1 - y)`,
  },
  {
    title: "Si de A se hacen 10 palés o más, de B como mucho 5",
    level: "medio",
    lesson: 5,
    source: "Problemas de repaso; 9",
    kind: LOGICA,
    statement: (
      <>
        <p>
          En un modelo de producción, x (entera) son los palés del producto A e y (entera) los del producto B. Si de A se fabrican 10 o más palés, de B se
          fabrican como mucho 5. Escribe las restricciones sin usar la disyunción de restricciones: define una binaria δ<sub>1</sub> que valga 1 si y solo si
          x ≥ 10, otra δ<sub>2</sub> que valga 1 si y solo si y ≤ 5, y relaciónalas.
        </p>
      </>
    ),
    steps: [
      {
        tex: r`x \ge 10\,\delta_1;\qquad x \le 9 + M_1\,\delta_1`,
        say: "La primera impide δ1 = 1 si x es menor que 10; la segunda obliga a δ1 = 1 si x llega a 10. M1 es lo más que puede valer x menos 9.",
      },
      {
        tex: r`y \le 5 + M_2\,(1 - \delta_2);\qquad y \ge 6\,(1 - \delta_2)`,
        say: "Con δ2 = 1, y no pasa de 5; con δ2 = 0, y es al menos 6. Así δ2 vale 1 justo cuando y ≤ 5.",
      },
      {
        tex: r`\delta_1 \le \delta_2`,
        say: "La implicación: si δ1 = 1, δ2 tiene que valer 1.",
      },
      {
        tex: r`\delta_1 = 1,\ \delta_2 = 0:\ \text{prohibido};\quad \text{los otros tres casos: permitidos}`,
        say: "Comprobamos: solo queda fuera fabricar 10 o más de A y 6 o más de B.",
      },
    ],
    answer: "x ≥ 10δ₁, x ≤ 9 + M₁δ₁, y ≤ 5 + M₂(1 − δ₂), y ≥ 6(1 − δ₂), δ₁ ≤ δ₂",
    answerTex: r`x \ge 10\delta_1,\ x \le 9 + M_1\delta_1;\ y \le 5 + M_2(1 - \delta_2),\ y \ge 6(1 - \delta_2);\ \delta_1 \le \delta_2`,
  },
  {
    title: "Exactamente 5 de X obliga a fabricar Y o Z, pero no los dos",
    level: "reto",
    lesson: 5,
    source: "Problemas de repaso; 10",
    kind: LOGICA,
    statement: (
      <>
        <p>
          Las variables enteras no negativas x, y, z son las unidades de los productos X, Y, Z. Si de X se fabrican exactamente 5 unidades, entonces se fabrica
          algo de Y o algo de Z, pero no de los dos (o exclusivo). ¿Qué restricciones hay que añadir?
        </p>
      </>
    ),
    steps: [
      {
        tex: r`e = 1 \Rightarrow x = 5:\quad x \le 5 + M\,(1 - e);\quad x \ge 5\,e`,
        say: "Una binaria e que, si vale 1, fija x en 5. M es lo más que puede valer x.",
      },
      {
        tex: r`e = 0 \Rightarrow x \le 4 \text{ o } x \ge 6:\quad x \le 4 + M\,(e + w);\quad x \ge 6\,(w - e)`,
        say: "Si e = 0, x no puede ser 5: otra binaria w elige entre por debajo o por encima. Así e vale 1 exactamente cuando x = 5.",
        note: "Con e = 0 y w = 0 rige x ≤ 4; con e = 0 y w = 1 rige x ≥ 6. Con e = 1 las dos quedan anuladas.",
      },
      {
        tex: r`y \le M\,a,\ y \ge a;\qquad z \le M\,b,\ z \ge b`,
        say: "Binarias a y b que valen 1 justo cuando se fabrica algo de Y o de Z.",
      },
      {
        tex: r`a + b \ge e;\qquad a + b \le 2 - e`,
        say: "Si e = 1, a + b = 1: uno de los dos y no ambos. Si e = 0, no se exige nada.",
      },
    ],
    answer: "e = 1 ⇔ x = 5 con dos binarias; a, b detectan Y y Z; a + b ≥ e y a + b ≤ 2 − e",
    answerTex: r`a + b \ge e;\quad a + b \le 2 - e`,
  },
  {
    title: "Al menos 7 de 10 restricciones",
    level: "basico",
    lesson: 5,
    source: "Problemas de repaso; 11",
    kind: LOGICA,
    statement: (
      <>
        <p>
          Un modelo tiene diez restricciones Σ<sub>j</sub> a<sub>ij</sub> x<sub>j</sub> ≤ b<sub>i</sub> (i = 1, …, 10). Se quiere que se cumplan al menos 7,
          y que las demás (las que decida el modelo) queden exentas. ¿Qué cambias o añades?
        </p>
      </>
    ),
    steps: [
      {
        tex: r`y_i = 1 \text{ si la restricción } i \text{ se exige};\ y_i \in \{0, 1\}`,
        say: "Una binaria por restricción.",
      },
      {
        tex: r`\sum_j a_{ij}\,x_j \le b_i + M_i\,(1 - y_i)\quad i = 1, \dots, 10`,
        say: "Con y_i = 1 queda la restricción original; con y_i = 0, el término M la anula.",
      },
      {
        tex: r`\sum_{i=1}^{10} y_i \ge 7`,
        say: "Se exigen al menos siete.",
      },
    ],
    answer: "Σ a_ij x_j ≤ b_i + M_i(1 − y_i) y Σ y_i ≥ 7",
    answerTex: r`\sum_j a_{ij} x_j \le b_i + M_i(1 - y_i);\quad \sum_i y_i \ge 7`,
  },
  {
    title: "Lo más cerca posible de 3 o de −3",
    level: "medio",
    lesson: 5,
    source: "Problemas de repaso; 12",
    kind: LOGICA,
    statement: (
      <>
        <p>
          Una variable libre x está limitada por un conjunto de restricciones. Se quiere que x quede lo más cerca posible del valor 3 o del valor −3 (de cualquiera
          de los dos). ¿Qué restricciones y qué función objetivo añades?
        </p>
      </>
    ),
    steps: [
      {
        tex: r`\min\ d`,
        say: "d será la distancia al valor más cercano de los dos.",
      },
      {
        tex: r`d \ge x - 3 - M\,y;\qquad d \ge 3 - x - M\,y`,
        say: "Con y = 0, d está por encima de |x − 3|: al minimizar, es esa distancia.",
      },
      {
        tex: r`d \ge x + 3 - M\,(1 - y);\qquad d \ge -x - 3 - M\,(1 - y)`,
        say: "Con y = 1, d es |x + 3|. El solver elegirá el valor de y que da la distancia menor.",
      },
      {
        tex: r`d \ge 0;\quad y \in \{0, 1\}`,
        say: "Es el valor absoluto de la lección 4 combinado con una disyunción.",
      },
    ],
    answer: "min d con d ≥ |x − 3| si y = 0 y d ≥ |x + 3| si y = 1",
    answerTex: r`\min d;\ d \ge \pm(x - 3) - M y;\ d \ge \pm(x + 3) - M(1 - y)`,
  },
  {
    title: "Secuencia con el menor número de piezas con retraso",
    level: "reto",
    lesson: 5,
    source: "Problemas de repaso; 13",
    kind: LOGICA,
    statement: (
      <>
        <p>
          Hay N piezas que mecanizar en una máquina. La pieza i tarda p<sub>i</sub> y debe entregarse en el instante d<sub>i</sub>. Plantea un modelo lineal que
          decida el orden para que el número de piezas entregadas tarde sea el menor posible. Usa x<sub>i</sub> (instante en que empieza la pieza i), r
          <sub>i</sub> binaria (1 si la pieza i llega tarde) e y<sub>ij</sub> binaria para cada pareja i &lt; j (1 si j va antes que i).
        </p>
      </>
    ),
    steps: [
      {
        tex: r`\min\ z = \sum_{i=1}^{N} r_i`,
        say: "Contamos las piezas que llegan tarde.",
      },
      {
        tex: r`x_i + p_i - d_i \le M\,r_i\quad i = 1, \dots, N`,
        say: "Si la pieza acaba después de su fecha, el lado izquierdo es positivo y obliga a r_i = 1. Al minimizar, r_i = 0 cuando llega a tiempo.",
      },
      {
        tex: r`x_i + p_i \le x_j + M\,y_{ij}`,
        say: "Si y_ij = 0, i va antes que j: i acaba antes de que empiece j.",
      },
      {
        tex: r`x_j + p_j \le x_i + M\,(1 - y_{ij})\quad i = 1, \dots, N - 1;\ j = i + 1, \dots, N`,
        say: "Si y_ij = 1, al revés. Así dos piezas nunca se solapan.",
      },
      {
        tex: r`M = \sum_{i=1}^{N} p_i;\quad x_i \ge 0;\ r_i,\ y_{ij} \in \{0, 1\}`,
        say: "M es la suma de todas las duraciones: ninguna pieza empieza ni acaba más tarde.",
      },
    ],
    answer: "min Σ r_i con x_i + p_i − d_i ≤ M r_i y la disyunción de cada pareja",
    answerTex: r`\min \sum r_i;\ x_i + p_i - d_i \le M r_i;\ x_i + p_i \le x_j + M y_{ij};\ x_j + p_j \le x_i + M(1 - y_{ij})`,
  },

  // ── Programación por metas y solver ───────────────────────────────────
  {
    title: "Plan de dos productos con tres metas ponderadas",
    level: "medio",
    lesson: 8,
    source: "Problemas de repaso; 14",
    kind: METAS,
    statement: (
      <>
        <p>
          x<sub>1</sub> y x<sub>2</sub> son los kg de los productos P1 y P2. Cada kg de P1 consume 2 L de materia prima y cada kg de P2, 3 L; hay 600 L. Por razones
          técnicas no se hacen más de 100 kg de P2. La dirección desea que: (G1) se hagan al menos 150 kg en total; (G2) de P1 no se hagan más de 150 kg; (G3) de
          P1 se haga al menos la mitad que de P2 más 75 kg. G1 y G2 son igual de importantes y G3 la mitad.
        </p>
        <p>Plantea el modelo de programación por metas ponderadas con normalización por porcentaje.</p>
      </>
    ),
    steps: [
      {
        tex: r`2x_1 + 3x_2 \le 600;\qquad x_2 \le 100;\qquad x_1,\ x_2 \ge 0`,
        say: "Las restricciones duras: la materia prima y el límite técnico.",
      },
      {
        tex: r`G_1:\ x_1 + x_2 + n_1 - p_1 = 150`,
        say: "Cada meta pasa a igualdad con su desviación por defecto, n, y por exceso, p.",
      },
      {
        tex: r`G_2:\ x_1 + n_2 - p_2 = 150;\qquad G_3:\ x_1 - \tfrac{1}{2}\,x_2 + n_3 - p_3 = 75`,
        say: "En la meta 3 pasamos x₂ al lado izquierdo para que la meta sea un número.",
      },
      {
        tex: r`G_1, G_3 \text{ son } \ge:\ n_1,\ n_3;\qquad G_2 \text{ es } \le:\ p_2`,
        say: "Elegimos la desviación mala de cada meta: quedarse corto en las de «al menos» y pasarse en la de «no más de».",
      },
      {
        tex: r`\min\ z = 1\cdot\frac{n_1}{150} + 1\cdot\frac{p_2}{150} + 0{,}5\cdot\frac{n_3}{75}`,
        say: "Cada desviación, dividida entre su meta y multiplicada por su peso.",
      },
      {
        tex: r`x_1 = 150,\ x_2 = 0:\ 2\cdot 150 = 300 \le 600;\quad 150 \ge 150;\quad 150 \ge 75 \;\Rightarrow\; z = 0`,
        say: "Comprobamos un plan: cumple las restricciones duras y las tres metas, así que el óptimo es z = 0.",
      },
    ],
    answer: "min n₁/150 + p₂/150 + 0,5·n₃/75 con las restricciones duras y las tres metas con desviaciones",
    answerTex: r`\min \frac{n_1}{150} + \frac{p_2}{150} + 0{,}5\,\frac{n_3}{75}`,
  },
  {
    title: "Cambios en un dato con la salida del solver",
    level: "basico",
    lesson: 9,
    kind: METAS,
    statement: (
      <>
        <p>El modelo</p>
        <LinearModel
          sense="max"
          objective="3x + 2y"
          constraints={[
            { tex: r`x + y \le 8`, note: "montaje" },
            { tex: r`2x + y \le 12`, note: "máquina" },
            { tex: r`y \le 6`, note: "mercado" },
            { tex: r`x,\ y \ge 0` },
          ]}
        />
        <p>
          da en el solver: x = 4, y = 4, z = 20; precios sombra 1 (montaje), 1 (máquina) y 0 (mercado). El rango del montaje es de 6 a 9 h y el de la máquina
          de 10 a 16 h.
        </p>
        <p>a) ¿Cuál es el beneficio con 7 h de montaje?</p>
        <p>b) ¿Y con 14 h de máquina?</p>
        <p>c) ¿Y si el mercado de B pasa a 10?</p>
      </>
    ),
    steps: [
      {
        part: "a) 7 h de montaje",
        tex: r`z' = z^* + \lambda\,(b' - b) = 20 + 1\cdot(7 - 8) = 19`,
        say: "7 está dentro del rango de 6 a 9: el precio sombra sigue valiendo.",
      },
      {
        part: "b) 14 h de máquina",
        tex: r`z' = 20 + 1\cdot(14 - 12) = 22`,
        say: "14 está en el rango de 10 a 16.",
      },
      {
        part: "c) Mercado de 10",
        tex: r`\lambda_{\text{mercado}} = 0 \;\Rightarrow\; z' = 20`,
        say: "La restricción del mercado tiene holgura (se usan 4 de 6): ampliarla no cambia nada.",
      },
    ],
    answer: "19; 22; 20",
    answerTex: r`19;\quad 22;\quad 20`,
  },
];

export const MODELOS_FIGURES: (ExerciseFigure | null)[] = [
  lpFigure({
    label: "Región factible del modelo de mínimo y desplazamiento de la segunda restricción",
    xmax: 13,
    ymax: 7,
    constraints: [
      { k: { a: 1 / 3, b: 1, sense: ">=", c: 3 }, name: "x₁/3 + x₂ = 3", color: P.blue, at: 0, dx: 6, dy: 14 },
      { k: { a: 1 / 2, b: 1, sense: "<=", c: 6 }, name: "x₁/2 + x₂ = 6", color: P.green, at: 0, dx: 8, dy: -6 },
      { k: { a: 1 / 3, b: -1, sense: "<=", c: 1 / 3 }, name: "x₁/3 − x₂ = 1/3", color: P.purple, at: 1, dx: -104, dy: -8 },
    ],
    at: { lines: 1, region: 2, arrow: 3, optimum: 4, moved: 6, moved2: 7 },
    arrow: { from: { x: 2, y: 4.2 }, dx: 2, dy: -1 },
    optimum: { p: { x: 38 / 5, y: 11 / 5 }, label: "(38/5; 11/5)" },
    moved: { index: 1, c: 7, p: { x: 44 / 5, y: 13 / 5 }, label: "(44/5; 13/5)" },
  }),
  lpFigure({
    label: "Región factible del taller, vértice óptimo y extremos del rango del horno",
    xmax: 80,
    ymax: 75,
    unit: 10,
    xLabel: "x",
    yLabel: "y",
    constraints: [
      { k: { a: 5, b: 2, sense: "<=", c: 140 }, name: "5x + 2y = 140", color: P.blue, at: 0, dx: 8, dy: 4 },
      { k: { a: 1, b: 2, sense: "<=", c: 80 }, name: "x + 2y = 80", color: P.green, at: 1, dx: -92, dy: -10 },
    ],
    at: { lines: 1, region: 2, arrow: 3, optimum: 4, moved: 6, moved2: 6, range: 8 },
    arrow: { from: { x: 4, y: 14 }, dx: 30, dy: 20 },
    optimum: { p: { x: 15, y: 32.5 }, label: "(15; 32,5)" },
    moved: { index: 0, c: 141, p: { x: 15.25, y: 32.375 }, label: "" },
    range: [
      { p: { x: 0, y: 40 }, label: "c = 80" },
      { p: { x: 80, y: 0 }, label: "c = 400" },
    ],
  }),
  ...Array.from({ length: 14 }, () => null),
];
