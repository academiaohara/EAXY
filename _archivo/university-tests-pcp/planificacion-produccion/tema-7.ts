import type { TestQuestion } from "../types";

const r = String.raw;

/** Posición final de la respuesta correcta en cada pregunta, para que no quede siempre en el mismo sitio. */
const TARGET: (0 | 1 | 2 | 3)[] = [2, 0, 1, 3, 1, 2, 3, 0, 1, 3, 2, 0, 3, 1, 2, 0, 3, 2];

/** Lleva el elemento `answer` a la posición `target`, sin cambiar el orden de los demás. */
export function reorder<T>(items: readonly [T, T, T, T], answer: number, target: number): [T, T, T, T] {
  const rest = items.filter((_, i) => i !== answer);
  return [...rest.slice(0, target), items[answer]!, ...rest.slice(target)] as [T, T, T, T];
}

/** Tema 7. Secuenciación de tareas. Preguntas propias sobre la teoría del tema, como las cuestiones cortas de examen. */
export const TEMA_7_RAW: TestQuestion[] = [
  {
    id: "p6-notacion",
    lesson: "notacion-medidas",
    q: "En la notación $\\langle n;\\ m;\\ F;\\ C_{\\max} \\rangle$, ¿qué indica la F?",
    options: [
      "Que todos los trabajos siguen la misma ruta por las máquinas",
      "Que cada trabajo tiene su propia ruta por las máquinas",
      "Que las máquinas trabajan en paralelo y son iguales",
      "Que el objetivo es acabar cada trabajo lo antes posible",
    ],
    answer: 0,
    steps: [
      { say: "El tercer hueco de la notación es el tipo de taller. F es flow shop: un taller en línea." },
      { say: "En un flow shop todos los trabajos recorren las máquinas en el mismo orden, aunque tarden distinto en cada una." },
    ],
  },
  {
    id: "p6-tardanza",
    lesson: "notacion-medidas",
    q: "Un trabajo con entrega $d_i = 12$ acaba en $C_i = 9$. ¿Cuánto valen su retraso $L_i$ y su tardanza $T_i$?",
    options: ["$L_i = -3$; $T_i = 0$", "$L_i = 3$; $T_i = 3$", "$L_i = -3$; $T_i = -3$", "$L_i = 0$; $T_i = 0$"],
    answer: 0,
    steps: [
      { say: "El retraso compara el fin con la entrega; si sale negativo, el trabajo se ha adelantado:", tex: r`L_i = C_i - d_i = 9 - 12 = -3` },
      { say: "La tardanza solo cuenta lo que se pasa de la fecha, así que nunca es negativa:", tex: r`T_i = \max(0;\ L_i) = \max(0;\ -3) = 0` },
    ],
  },
  {
    id: "p6-spt",
    lesson: "reglas-una-maquina",
    q: "En una máquina con todos los trabajos disponibles desde el instante 0, ¿qué regla minimiza el tiempo medio de flujo?",
    options: ["SPT", "EDD", "LPT", "FIFO"],
    answer: 0,
    steps: [
      { say: "Si todos llegan en 0, el flujo de cada trabajo es su fin, y el flujo medio es la suma de fines entre n:", tex: r`\bar F = \tfrac{1}{n} \sum C_i` },
      { say: "Cada trabajo retrasa a todos los que van detrás de él. Poniendo primero los cortos, ese retraso es el menor posible: es la regla SPT." },
    ],
  },
  {
    id: "p6-makespan-una",
    lesson: "reglas-una-maquina",
    q: "En una máquina sin tiempos de preparación y con todos los trabajos disponibles desde 0, ¿cómo afecta el orden al makespan?",
    options: [
      "Lo deja igual: siempre es la suma de las duraciones",
      "Lo hace mínimo ordenar de menor a mayor duración",
      "Lo hace mínimo ordenar por la fecha de entrega",
      "Lo hace mínimo ordenar de mayor a menor duración",
    ],
    answer: 0,
    steps: [
      { say: "La máquina no para nunca: empieza en 0 y encadena un trabajo tras otro." },
      { say: "Así que el último acaba cuando se han hecho todos, sea cual sea el orden:", tex: r`C_{\max} = \sum t_i` },
    ],
  },
  {
    id: "p6-wspt",
    lesson: "reglas-una-maquina",
    q: "Con un peso $w_i$ para cada trabajo, ¿cómo se ordenan para minimizar $\\sum w_i C_i$ en una máquina?",
    options: ["De menor a mayor $t_i / w_i$", "De mayor a menor $t_i / w_i$", "De menor a mayor $w_i$", "De mayor a menor $w_i \\cdot t_i$"],
    answer: 0,
    steps: [
      { say: "Conviene que vayan primero los que aportan mucho peso por cada hora de máquina que ocupan." },
      { say: "Eso es ordenar por el cociente entre tiempo y peso, de menor a mayor: la regla WSPT.", tex: r`\tfrac{t_i}{w_i} \ \text{creciente}` },
    ],
  },
  {
    id: "p6-edd",
    lesson: "reglas-una-maquina",
    q: "En una máquina, la secuencia EDD deja dos trabajos retrasados. ¿Qué se puede asegurar?",
    options: [
      "Que ningún orden tiene menor tardanza máxima",
      "Que ningún orden tiene menos trabajos retrasados",
      "Que ningún orden tiene menor suma de los fines",
      "Que ningún orden tiene menor tardanza total",
    ],
    answer: 0,
    steps: [
      { say: "EDD ordena por fecha de entrega y es óptima para el retraso máximo y la tardanza máxima.", tex: r`\text{EDD} \Rightarrow \min L_{\max},\ \min T_{\max}` },
      { say: "Para el número de retrasados hay que aplicar Moore-Hodgson, que puede dejar menos; y la tardanza total no tiene regla exacta sencilla." },
    ],
  },
  {
    id: "p6-moore",
    lesson: "reglas-una-maquina",
    q: "En el algoritmo de Moore-Hodgson, al encontrar el primer trabajo que llega tarde, ¿qué se hace?",
    options: [
      "Se saca el más largo de los programados hasta él",
      "Se saca el propio trabajo que llega tarde",
      "Se saca el más corto de los programados hasta él",
      "Se saca el de fecha de entrega más lejana",
    ],
    answer: 0,
    steps: [
      { say: "Se parte de la secuencia EDD y se recorre hasta el primer trabajo que llega tarde." },
      { say: "Entre los programados hasta él, incluido él mismo, se saca el más largo y se manda al final: así se adelanta lo máximo a los demás." },
    ],
  },
  {
    id: "p6-rc",
    lesson: "rot-ratio-critico",
    q: "Un producto tiene 120 unidades en almacén, se venden 30 al día y su lote tarda 2 días en fabricarse. ¿Cuánto vale su ratio crítico?",
    options: ["4", "2", "8", "0,5"],
    answer: 1,
    steps: [
      { say: "Primero, los días que aguanta el stock:", tex: r`ROT = \tfrac{120}{30} = 4\ \text{días}` },
      { say: "El ratio crítico divide esos días entre lo que tarda en reponerse:", tex: r`RC = \tfrac{ROT}{t} = \tfrac{4}{2} = 2` },
    ],
  },
  {
    id: "p6-rc-menor",
    lesson: "rot-ratio-critico",
    q: "El ratio crítico de un pedido vale 0,8. ¿Qué indica?",
    options: [
      "Que llegará tarde aunque se empiece ya",
      "Que le sobra un 20 % del tiempo disponible",
      "Que lleva hecho el 80 % de su fabricación",
      "Que se puede dejar para el final de la cola",
    ],
    answer: 0,
    steps: [
      { say: "El ratio crítico es el tiempo que falta hasta la entrega entre lo que se tarda en hacerlo:", tex: r`RC = \tfrac{d - \text{hoy}}{t} = 0{,}8` },
      { say: "Si es menor que 1, el tiempo disponible no llega para fabricarlo: aunque empiece ahora, acabará tarde." },
    ],
  },
  {
    id: "p6-kauffman",
    lesson: "tiempos-preparacion",
    q: "Al secuenciar con tiempos de preparación que dependen del orden, ¿por qué se aplica Kauffman empezando por cada trabajo?",
    options: [
      "Porque el trabajo inicial condiciona el resto de la secuencia",
      "Porque así se obtiene siempre el óptimo exacto",
      "Porque hay que volver al primer trabajo al acabar la secuencia completa",
      "Porque la matriz de preparaciones es siempre simétrica",
    ],
    answer: 0,
    steps: [
      { say: "Kauffman elige en cada paso el cambio más barato desde el trabajo actual." },
      { say: "Lo que se elige después depende de dónde se empieza; probando cada inicio se evita quedarse con un mal arranque." },
    ],
  },
  {
    id: "p6-johnson",
    lesson: "regla-johnson",
    q: "En la regla de Johnson con dos máquinas, un trabajo tarda 3 en M1 y 8 en M2. ¿Dónde va?",
    options: [
      "Hacia el principio, entre los de menor tiempo en M1",
      "Hacia el final, entre los de menor tiempo en M2",
      "Justo en el medio de la secuencia",
      "Siempre en la última posición",
    ],
    answer: 0,
    steps: [
      { say: "Se mira el menor de sus dos tiempos: es el 3, en M₁.", tex: r`\min(3;\ 8) = 3 \ \text{en } M_1` },
      { say: "Si el menor está en M₁, el trabajo va delante, ordenado con los demás de su grupo por tiempo en M₁ creciente." },
    ],
  },
  {
    id: "p6-johnson-calc",
    lesson: "regla-johnson",
    q: "Tres trabajos pasan por M1 y M2 con tiempos J1 (4; 2), J2 (1; 5) y J3 (3; 6). ¿Qué secuencia da Johnson?",
    options: ["J2 – J3 – J1", "J1 – J3 – J2", "J2 – J1 – J3", "J3 – J2 – J1"],
    answer: 0,
    steps: [
      { say: "J₂ y J₃ tienen el menor tiempo en M₁: van delante, por tiempo en M₁ creciente.", tex: r`J_2\,(1) \to J_3\,(3)` },
      { say: "J₁ tiene el menor tiempo en M₂: va detrás.", tex: r`J_2 \to J_3 \to J_1` },
    ],
  },
  {
    id: "p6-dominada",
    lesson: "regla-johnson",
    q: "¿Cuándo da el óptimo aplicar Johnson a tres máquinas con $a_i = t_{i1} + t_{i2}$ y $b_i = t_{i2} + t_{i3}$?",
    options: [
      "Cuando el mayor tiempo en M2 no pasa del menor en M1 o en M3",
      "Cuando M2 es la máquina más lenta y la que más carga tiene",
      "Cuando todos los trabajos tardan exactamente lo mismo en M2",
      "Cuando M1 y M3 tienen la misma carga total de trabajo",
    ],
    answer: 0,
    steps: [
      { say: "Hace falta que la máquina central esté dominada: que nunca sea el cuello de botella.", tex: r`\max t_{i2} \le \min t_{i1}\ \text{o}\ \max t_{i2} \le \min t_{i3}` },
      { say: "Entonces el problema equivale a dos máquinas ficticias, y Johnson con ellas da el óptimo." },
    ],
  },
  {
    id: "p6-cds",
    lesson: "heuristicas-flow-shop",
    q: "En un flow shop de 5 máquinas, ¿cuántas secuencias candidatas genera el método CDS?",
    options: ["4", "5", "2", "10"],
    answer: 0,
    steps: [
      { say: "CDS forma dos máquinas ficticias con las k primeras y las k últimas, para k desde 1 hasta m − 1:", tex: r`k = 1,\ 2,\ 3,\ 4` },
      { say: "Cada k da un problema de Johnson y una secuencia candidata: cuatro en total." },
    ],
  },
  {
    id: "p6-neh",
    lesson: "heuristicas-flow-shop",
    q: "En la heurística NEH, ¿en qué orden se van insertando los trabajos?",
    options: [
      "De mayor a menor tiempo total en todas las máquinas",
      "De menor a mayor tiempo total en todas las máquinas",
      "De mayor a menor tiempo en la primera máquina",
      "Por orden de fecha de entrega de cada trabajo",
    ],
    answer: 0,
    steps: [
      { say: "NEH suma el tiempo de cada trabajo en todas las máquinas y los ordena de mayor a menor.", tex: r`\sum_j t_{ij} \ \text{decreciente}` },
      { say: "Así los más largos, que más pesan en el makespan, se colocan primero, cuando aún hay sitio para elegir." },
    ],
  },
  {
    id: "p6-jackson",
    lesson: "job-shop-jackson",
    q: "En el algoritmo de Jackson, ¿en qué orden atiende la máquina M1 los grupos de trabajos?",
    options: ["$J^{12}$, luego $J^{1}$ y luego $J^{21}$", "$J^{21}$, luego $J^{1}$ y luego $J^{12}$", "$J^{1}$, luego $J^{12}$ y luego $J^{21}$", "$J^{12}$, luego $J^{21}$ y luego $J^{1}$"],
    answer: 0,
    steps: [
      { say: "M₁ empieza por los que van de M₁ a M₂, para que lleguen pronto a la segunda máquina." },
      { say: "Luego hace los que solo usan M₁ y deja para el final los que vienen de M₂, que antes tienen que pasar por allí.", tex: r`J^{12} \to J^{1} \to J^{21}` },
    ],
  },
  {
    id: "p6-indice",
    lesson: "carga-maquinas",
    q: "Un trabajo cuesta 150 € en M1 y 120 € en M2. ¿Cuánto vale su índice en M1?",
    options: ["1,25", "0,8", "1", "1,5"],
    answer: 0,
    steps: [
      { say: "El índice divide cada coste entre el menor coste de ese trabajo:", tex: r`I_{ij} = \tfrac{c_{ij}}{\min_k c_{ik}}` },
      { say: "El menor es el de M₂, 120 €:", tex: r`I_{1} = \tfrac{150}{120} = 1{,}25` },
    ],
  },
  {
    id: "p6-indice-optimo",
    lesson: "carga-maquinas",
    q: "Tras aplicar el método de los índices, todo cabe en las máquinas. ¿Qué se puede asegurar?",
    options: [
      "Que la carga es factible, pero puede no ser la más barata",
      "Que la carga es la más barata de todas las posibles",
      "Que cada trabajo está en su máquina más barata",
      "Que ninguna de las máquinas queda con horas libres",
    ],
    answer: 0,
    steps: [
      { say: "El método mueve trabajos hasta que la carga cabe, siempre el que menos encarece en ese momento." },
      { say: "Es un tanteo ordenado: la carga final es factible, pero solo el modelo de asignación garantiza el coste mínimo." },
    ],
  },
];

/** Preguntas con la correcta en su sitio definitivo. */
export const TEMA_7_TARGET = TARGET;
export const TEMA_7: TestQuestion[] = TEMA_7_RAW.map((q, i) => ({ ...q, options: reorder(q.options, q.answer, TARGET[i]!), answer: TARGET[i]! }));
