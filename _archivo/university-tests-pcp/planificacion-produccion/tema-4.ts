import type { TestQuestion } from "../types";
import { reorder } from "./tema-7";

const r = String.raw;

/** Posición final de la respuesta correcta en cada pregunta, para que no quede siempre en el mismo sitio. */
const TARGET: (0 | 1 | 2 | 3)[] = [3, 1, 0, 2, 1, 3, 0, 2, 3, 0, 1, 2, 0, 3, 1];

/** Tema 4. MPS y ATP. Preguntas propias sobre la teoría del tema, como las cuestiones cortas de examen. */
export const TEMA_4_RAW: TestQuestion[] = [
  {
    id: "p3-que-es",
    lesson: "programa-maestro",
    q: "¿Qué indica el programa maestro de producción (MPS)?",
    options: [
      "Cuánto se termina de cada producto final en cada periodo",
      "Cuánto se fabrica de cada familia de productos al mes",
      "Cuándo se lanza cada pedido de componentes y materiales",
      "En qué orden se procesan los trabajos en cada máquina",
    ],
    answer: 0,
    steps: [
      { say: "El MPS baja el plan agregado a productos concretos y periodos cortos." },
      { say: "Dice cuánto se termina de cada producto final en cada periodo, y de ahí parte el MRP." },
    ],
  },
  {
    id: "p3-inventario",
    lesson: "programa-maestro",
    q: "Quedan $30$ unidades, la demanda del periodo es $70$ y se fabrica en lotes de $100$. ¿Cuál es el inventario proyectado al final?",
    options: ["$60$ unidades", "$0$ unidades", "$40$ unidades", "$100$ unidades"],
    answer: 0,
    steps: [
      { say: "Faltan 40, así que entra un lote:", tex: r`MPS = 100` },
      { say: "Inventario al final:", tex: r`I = 30 + 100 - 70 = 60` },
    ],
  },
  {
    id: "p3-lote-minimo",
    lesson: "programa-maestro",
    q: "Quedan $20$ unidades, la demanda es $70$ y hay un lote mínimo de $60$. ¿Cuánto se fabrica?",
    options: ["$60$ unidades", "$50$ unidades", "$120$ unidades", "$70$ unidades"],
    answer: 0,
    steps: [
      { say: "Faltan:", tex: r`70 - 20 = 50` },
      { say: "Es menos que el mínimo, así que se fabrica el mínimo:", tex: r`\max(50;\ 60) = 60` },
    ],
  },
  {
    id: "p3-maximo",
    lesson: "pedidos-firme-dtf",
    q: "Fuera de la barrera de demanda, la previsión es $60$ y los pedidos en firme son $75$. ¿Qué demanda usa el MPS?",
    options: ["$75$ unidades", "$60$ unidades", "$135$ unidades", "$15$ unidades"],
    answer: 0,
    steps: [
      { say: "Fuera del DTF se usa lo mayor de previsión y pedidos:", tex: r`D = \max(60;\ 75) = 75` },
      { say: "Los pedidos ya superan lo previsto: la previsión se ha quedado corta." },
    ],
  },
  {
    id: "p3-dtf",
    lesson: "pedidos-firme-dtf",
    q: "Dentro de la barrera de demanda (DTF), la previsión es $60$ y los pedidos en firme son $45$. ¿Qué demanda usa el MPS?",
    options: ["$45$ unidades", "$60$ unidades", "$105$ unidades", "$15$ unidades"],
    answer: 0,
    steps: [
      { say: "Dentro de la barrera ya no se aceptan pedidos nuevos." },
      { say: "Lo que falta por vender de la previsión no se venderá: solo cuentan los pedidos.", tex: r`D = PF = 45` },
    ],
  },
  {
    id: "p3-dtf-que-es",
    lesson: "pedidos-firme-dtf",
    q: "¿Qué marca la barrera de demanda (DTF)?",
    options: [
      "Hasta dónde el plan está congelado y no admite pedidos nuevos",
      "Hasta dónde el sistema puede cambiar el MPS por su cuenta",
      "Desde dónde se dejan de tener en cuenta los pedidos en firme",
      "Desde dónde se fabrica en lotes en vez de lote a lote",
    ],
    answer: 0,
    steps: [
      { say: "Las primeras semanas del plan ya están en marcha." },
      { say: "La DTF marca su final: antes, no se aceptan cambios ni pedidos nuevos." },
    ],
  },
  {
    id: "p3-atp1",
    lesson: "atp",
    q: "El inventario inicial es $50$, el MPS del periodo 1 es $100$, el siguiente MPS está en el periodo 3 y los pedidos en firme de los periodos 1 y 2 son $80$ y $45$. ¿Cuál es el ATP del periodo 1?",
    options: ["$25$ unidades", "$70$ unidades", "$125$ unidades", "$55$ unidades"],
    answer: 0,
    steps: [
      { say: "En el periodo 1 se cuenta el inventario inicial y se restan los pedidos hasta el siguiente MPS:", tex: r`ATP_1 = I_0 + MPS_1 - (PF_1 + PF_2)` },
      { say: "Con los datos:", tex: r`ATP_1 = 50 + 100 - (80 + 45) = 25` },
    ],
  },
  {
    id: "p3-atp-t",
    lesson: "atp",
    q: "En el periodo 4 hay un MPS de $100$ y el siguiente está en el 6. Los pedidos en firme de los periodos 4 y 5 son $40$ y $35$. ¿Cuál es su ATP?",
    options: ["$25$ unidades", "$60$ unidades", "$65$ unidades", "$175$ unidades"],
    answer: 0,
    steps: [
      { say: "En un periodo con MPS se restan los pedidos hasta el siguiente MPS:", tex: r`ATP_4 = MPS_4 - (PF_4 + PF_5)` },
      { say: "Con los datos:", tex: r`ATP_4 = 100 - (40 + 35) = 25` },
    ],
  },
  {
    id: "p3-atp-prevision",
    lesson: "atp",
    q: "¿Por qué el ATP se calcula con los pedidos en firme y no con la previsión?",
    options: [
      "Porque dice lo que aún no tiene dueño, no lo que se espera vender",
      "Porque la previsión ya se usa para calcular el ATP del periodo 1",
      "Porque los pedidos en firme siempre son mayores que la previsión",
      "Porque la previsión solo se conoce dentro de la barrera de demanda",
    ],
    answer: 0,
    steps: [
      { say: "La previsión es lo que se espera vender: aún no está comprometido." },
      { say: "Lo que se puede prometer es lo fabricado que no tiene ya un pedido asignado." },
    ],
  },
  {
    id: "p3-atp-negativo",
    lesson: "atp",
    q: "Un ATP sale $-20$ y el ATP del periodo con MPS anterior es $30$. ¿Cómo quedan tras corregirlos?",
    options: ["$10$ y $0$", "$30$ y $-20$", "$50$ y $0$", "$0$ y $10$"],
    answer: 0,
    steps: [
      { say: "Lo que no cubre un lote se saca de lo fabricado antes:", tex: r`30 - 20 = 10` },
      { say: "El negativo queda en 0: ese lote no deja nada por prometer." },
    ],
  },
  {
    id: "p3-opcion",
    lesson: "mps-dos-niveles",
    q: "Fuera de la barrera, la previsión del producto es $100$ y sus pedidos en firme $20$. Una opción la llevan el $30$ %. ¿Cuál es la previsión de la opción?",
    options: ["$24$ unidades", "$30$ unidades", "$6$ unidades", "$80$ unidades"],
    answer: 0,
    steps: [
      { say: "La opción se lleva su porcentaje de lo que falta por vender:", tex: r`D^{op} = 0{,}3 \cdot (100 - 20)` },
      { say: "Con los datos:", tex: r`D^{op} = 0{,}3 \cdot 80 = 24` },
    ],
  },
  {
    id: "p3-opcion-dtf",
    lesson: "mps-dos-niveles",
    q: "En el MPS de dos niveles, ¿cuánto vale la previsión de una opción dentro de la barrera de demanda?",
    options: [
      "Cero: solo cuentan los pedidos en firme de la opción",
      "Su porcentaje de la previsión del producto completo",
      "Su porcentaje de los pedidos en firme del producto",
      "Lo mismo que fuera de la barrera, sin ningún cambio",
    ],
    answer: 0,
    steps: [
      { say: "Dentro de la barrera ya no se venderá nada nuevo." },
      { say: "Lo vendido de la opción ya está en sus pedidos en firme, así que su previsión es 0." },
    ],
  },
  {
    id: "p3-ato",
    lesson: "mps-dos-niveles",
    q: "¿Por qué en montaje a pedido (AtO) se programan módulos en lugar de productos finales?",
    options: [
      "Porque hay muchas más combinaciones que módulos que prever",
      "Porque los módulos no necesitan previsión de la demanda",
      "Porque los productos finales se fabrican siempre contra stock",
      "Porque el MRP no puede calcular productos con opciones",
    ],
    answer: 0,
    steps: [
      { say: "Unas pocas opciones de cada módulo dan muchísimas combinaciones de producto." },
      { say: "Prever cada combinación es imposible; prever cada módulo con su porcentaje, no." },
    ],
  },
  {
    id: "p3-cartera",
    lesson: "cartera-pedidos",
    q: "La cartera es de $100$ h, entran $90$ h y se producen $110$ h. ¿Cuál es la cartera al final?",
    options: ["$80$ horas", "$120$ horas", "$100$ horas", "$300$ horas"],
    answer: 0,
    steps: [
      { say: "La cartera crece con lo que entra y baja con lo que se produce:", tex: r`B_t = B_{t-1} + D_t - P_t` },
      { say: "Con los datos:", tex: r`B = 100 + 90 - 110 = 80` },
    ],
  },
  {
    id: "p3-nivelar",
    lesson: "cartera-pedidos",
    q: "Entran $400$ h en $4$ meses con $80$ días laborables, y la cartera debe bajar de $120$ a $80$ h. ¿Qué ritmo diario nivela la producción?",
    options: ["$5{,}5$ h al día", "$5$ h al día", "$6{,}5$ h al día", "$4{,}5$ h al día"],
    answer: 0,
    steps: [
      { say: "Hay que producir lo que entra más lo que baja la cartera:", tex: r`400 + 120 - 80 = 440` },
      { say: "Se reparte por días laborables:", tex: r`\tfrac{440}{80} = 5{,}5` },
    ],
  },
];

/** Preguntas con la correcta en su sitio definitivo. */
export const TEMA_4_TARGET = TARGET;
export const TEMA_4: TestQuestion[] = TEMA_4_RAW.map((q, i) => ({ ...q, options: reorder(q.options, q.answer, TARGET[i]!), answer: TARGET[i]! }));
