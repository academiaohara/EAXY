import type { TestQuestion } from "../types";
import { reorder } from "./tema-7";

const r = String.raw;

/** Posición final de la respuesta correcta en cada pregunta, para que no quede siempre en el mismo sitio. */
const TARGET: (0 | 1 | 2 | 3)[] = [3, 1, 0, 2, 0, 3, 1, 0, 2, 3, 1, 2, 0, 3, 1, 0, 2, 1];

/** Tema 3. Planificación agregada. Preguntas propias sobre la teoría del tema, como las cuestiones cortas de examen. */
export const TEMA_3_RAW: TestQuestion[] = [
  {
    id: "p2-estrategia",
    lesson: "sistemas-jerarquicos",
    q: "Una empresa guarda componentes estándar y monta cada pedido con las opciones que elige el cliente. ¿Qué estrategia sigue?",
    options: ["Montaje a pedido (AtO)", "Fabricación contra stock (MtS)", "Fabricación a pedido (MtO)", "Diseño a pedido (EtO)"],
    answer: 0,
    steps: [
      { say: "Lo que hay en stock son componentes: el producto final no existe hasta que llega el pedido." },
      { say: "Solo el montaje se hace contra pedido: es montaje a pedido, como en coches u ordenadores." },
    ],
  },
  {
    id: "p2-niveles",
    lesson: "sistemas-jerarquicos",
    q: "En un sistema jerárquico de planificación, ¿qué plan se comprueba con un análisis aproximado de los centros críticos (RCCP)?",
    options: ["El plan maestro (MPS)", "El plan agregado", "El plan estratégico", "Las órdenes del MRP"],
    answer: 0,
    steps: [
      { say: "Cada plan se comprueba con la capacidad a su nivel de detalle." },
      { say: "El plan agregado se comprueba con los recursos globales (RRP), el plan maestro con los centros críticos (RCCP) y el MRP con todos los centros (CRP)." },
    ],
  },
  {
    id: "p2-desagregar",
    lesson: "sistemas-jerarquicos",
    q: "El plan agregado da $480$ unidades a una familia de tres artículos con previsiones de $200$; $100$ y $300$. Repartiendo en proporción a la previsión, ¿cuánto toca al artículo de $300$?",
    options: ["$240$", "$300$", "$160$", "$200$"],
    answer: 0,
    steps: [
      { say: "La familia prevé 600, y el plan cubre esta parte:", tex: r`\tfrac{480}{600} = 0{,}8` },
      { say: "Cada artículo recibe esa parte de su previsión:", tex: r`300\cdot 0{,}8 = 240` },
    ],
  },
  {
    id: "p2-que-es",
    lesson: "plan-agregado",
    q: "¿Qué decide el plan agregado?",
    options: [
      "Producción y capacidad de cada familia en los próximos meses",
      "Cuánto se termina de cada producto final cada semana",
      "Cuándo se lanza cada pedido de componentes",
      "En qué orden pasan los trabajos por cada máquina",
    ],
    answer: 0,
    steps: [
      { say: "El plan agregado trabaja con familias y meses, a varios meses vista." },
      { say: "Decide cuánto fabricar de cada familia y con qué capacidad: plantilla, horas extra, stock o subcontratación." },
    ],
  },
  {
    id: "p2-palancas",
    lesson: "plan-agregado",
    q: "¿Cuál de estas medidas no cambia la capacidad, sino que absorbe la diferencia con la demanda?",
    options: ["Fabricar antes para stock", "Hacer horas extra", "Subcontratar parte de la producción", "Contratar obreros eventuales"],
    answer: 0,
    steps: [
      { say: "Horas extra, subcontratar y contratar aumentan lo que se puede producir en el mes." },
      { say: "Fabricar para stock no aumenta la capacidad: usa la de un mes flojo para cubrir uno fuerte." },
    ],
  },
  {
    id: "p2-unidad",
    lesson: "plan-agregado",
    q: "Se piden $600$ unidades de una familia que lleva $0{,}5$ h y $200$ de otra que lleva $1{,}5$ h. Con $160$ h por obrero al mes, ¿cuántos obreros hacen falta?",
    options: ["$3{,}75$ obreros", "$5$ obreros", "$2{,}5$ obreros", "$4{,}5$ obreros"],
    answer: 0,
    steps: [
      { say: "Se pasa todo a horas:", tex: r`600 \cdot 0{,}5 + 200 \cdot 1{,}5 = 600 \text{ h}` },
      { say: "Y se divide entre las horas de un obrero:", tex: r`\tfrac{600}{160} = 3{,}75` },
    ],
  },
  {
    id: "p2-nivelar",
    lesson: "nivelar-perseguir",
    q: "La demanda de tres meses es $1000$, $1600$ y $1000$ unidades, con $20$ días cada mes y $10$ unidades por obrero y día. Sin stock inicial, ¿qué plantilla fija evita roturas?",
    options: ["$7$ obreros", "$6$ obreros", "$8$ obreros", "$5$ obreros"],
    answer: 0,
    steps: [
      { say: "La producción acumulada debe cubrir la demanda acumulada al final de cada mes:", tex: r`\tfrac{1000}{200} = 5;\ \tfrac{2600}{400} = 6{,}5;\ \tfrac{3600}{600} = 6` },
      { say: "Manda el mes 2; hacia arriba:", tex: r`W = 7` },
    ],
  },
  {
    id: "p2-perseguir",
    lesson: "nivelar-perseguir",
    q: "Al perseguir la demanda con la plantilla, ¿qué cambia de un mes a otro?",
    options: ["La plantilla, con contrataciones y despidos", "El stock, que sube en los meses flojos", "La cartera de trabajos pendientes", "El precio, para llenar los meses flojos"],
    answer: 0,
    steps: [
      { say: "Perseguir es tener cada mes los obreros justos para lo que se vende." },
      { say: "Así casi no hay stock, pero se contrata en los meses fuertes y se despide en los flojos." },
    ],
  },
  {
    id: "p2-perseguir-obreros",
    lesson: "nivelar-perseguir",
    q: "Un mes pide $2300$ unidades, tiene $22$ días y cada obrero hace $10$ unidades al día. Al perseguir la demanda, ¿cuántos obreros se ponen?",
    options: ["$11$ obreros", "$10$ obreros", "$12$ obreros", "$23$ obreros"],
    answer: 0,
    steps: [
      { say: "Obreros que pide el mes:", tex: r`\tfrac{2300}{10 \cdot 22} \approx 10{,}45` },
      { say: "Con 10 no se llega, así que se redondea hacia arriba:", tex: r`W = 11` },
    ],
  },
  {
    id: "p2-balance",
    lesson: "modelo-lineal",
    q: "En el modelo lineal del plan, ¿cuál es el balance de la plantilla?",
    options: ["$W_t = W_{t-1} + H_t - F_t$", "$W_t = W_{t-1} - H_t + F_t$", "$W_t = H_t - F_t$", "$W_t = W_{t-1} + H_t + F_t$"],
    answer: 0,
    steps: [
      { say: "La plantilla de un mes es la del anterior, más lo que entra y menos lo que sale." },
      { say: "Entran los contratados y salen los despedidos:", tex: r`W_t = W_{t-1} + H_t - F_t` },
    ],
  },
  {
    id: "p2-coste-cambios",
    lesson: "coste-plan",
    q: "La plantilla pasa de $12$ a $15$ obreros y después a $10$. Contratar cuesta $1500$ € y despedir $2500$ €. ¿Cuánto cuestan los cambios?",
    options: ["$17\\,000$ €", "$15\\,000$ €", "$20\\,000$ €", "$12\\,500$ €"],
    answer: 0,
    steps: [
      { say: "Se contratan 3 y después se despiden 5." },
      { say: "Cada cambio con su coste:", tex: r`3 \cdot 1500 + 5 \cdot 2500 = 4500 + 12\,500 = 17\,000` },
    ],
  },
  {
    id: "p2-cual-gana",
    lesson: "coste-plan",
    q: "Si contratar y despedir sale muy caro y mantener stock es barato, ¿qué plan suele costar menos?",
    options: ["Nivelar la plantilla", "Perseguir la demanda", "Subcontratar todo el pico", "Despedir en los meses flojos"],
    answer: 0,
    steps: [
      { say: "Perseguir paga contrataciones y despidos cada mes; nivelar paga stock." },
      { say: "Si los cambios de plantilla son lo caro y el stock lo barato, conviene mantener la plantilla y acumular stock." },
    ],
  },
  {
    id: "p2-mixto",
    lesson: "coste-plan",
    q: "¿Qué es un plan mixto?",
    options: ["Combina cambios de plantilla y algo de stock", "Usa dos turnos todos los meses", "Fabrica dos familias a la vez", "Mezcla previsión y pedidos en firme"],
    answer: 0,
    steps: [
      { say: "Nivelar y perseguir son los extremos: todo stock o todo cambios de plantilla." },
      { say: "El mixto cambia la plantilla solo a veces y cubre el resto con stock, horas extra o subcontratación." },
    ],
  },
  {
    id: "p2-tabular-real",
    lesson: "metodo-tabular",
    q: "El mes anterior se fabricaron $440$ unidades para stock de una familia que este mes pide $29\\,754$. ¿Cuánto hay que fabricar este mes?",
    options: ["$29\\,314$ unidades", "$29\\,754$ unidades", "$30\\,194$ unidades", "$28\\,874$ unidades"],
    answer: 0,
    steps: [
      { say: "Lo fabricado para stock ya está hecho:", tex: r`A^{\text{real}}_t = A_t - S_{t-1}` },
      { say: "Con los datos:", tex: r`29\,754 - 440 = 29\,314` },
    ],
  },
  {
    id: "p2-tabular-falta",
    lesson: "metodo-tabular",
    q: "Hacen falta $6{,}14$ obreros y hay $5$. Un obrero hace $1000$ piezas al día y el mes tiene $19$ días. ¿Cuántas piezas faltan?",
    options: ["$21\\,660$ piezas", "$19\\,000$ piezas", "$116\\,660$ piezas", "$95\\,000$ piezas"],
    answer: 0,
    steps: [
      { say: "Faltan obreros:", tex: r`6{,}14 - 5 = 1{,}14` },
      { say: "Lo que dejan de hacer en el mes:", tex: r`1{,}14 \cdot 1000 \cdot 19 = 21\,660` },
    ],
  },
  {
    id: "p2-rrp-media",
    lesson: "lista-recursos",
    q: "Una línea es un $60\\,\\%$ de una familia que lleva $0{,}5$ h y un $40\\,\\%$ de otra que lleva $1$ h. ¿Cuántas horas consume la unidad media?",
    options: ["$0{,}7$ h", "$0{,}75$ h", "$1{,}5$ h", "$0{,}6$ h"],
    answer: 0,
    steps: [
      { say: "La unidad media pondera cada familia con su mix:", tex: r`u = \textstyle\sum \text{mix}_i \cdot h_i` },
      { say: "Con los datos:", tex: r`0{,}6 \cdot 0{,}5 + 0{,}4 \cdot 1 = 0{,}7` },
    ],
  },
  {
    id: "p2-rrp-viable",
    lesson: "lista-recursos",
    q: "La lista de recursos da una carga de $725$ h en una máquina con $200$ h disponibles. ¿Qué conviene hacer?",
    options: ["Cambiar el plan o conseguir más máquina", "Cubrirlo con horas extra ese mes", "Aprobar el plan tal como está", "Esperar al MRP para decidirlo"],
    answer: 0,
    steps: [
      { say: "La carga es más del triple de lo disponible:", tex: r`\tfrac{725}{200} \approx 3{,}6` },
      { say: "Un exceso tan grande no se cubre con horas extra: hay que cambiar el plan agregado o conseguir capacidad." },
    ],
  },
  {
    id: "p2-intermedia",
    lesson: "modelo-lineal",
    q: "En el modelo lineal del plan agregado, ¿qué variable es intermedia?",
    options: ["El inventario al final de cada mes", "Los obreros contratados cada mes", "Las horas extra de cada mes", "Las unidades subcontratadas cada mes"],
    answer: 0,
    steps: [
      { say: "Las intermedias se calculan con una igualdad a partir de otras variables." },
      { say: "El inventario sale de su balance: el del mes anterior más lo que entra menos la demanda." },
    ],
  },
];

/** Preguntas con la correcta en su sitio definitivo. */
export const TEMA_3_TARGET = TARGET;
export const TEMA_3: TestQuestion[] = TEMA_3_RAW.map((q, i) => ({ ...q, options: reorder(q.options, q.answer, TARGET[i]!), answer: TARGET[i]! }));
