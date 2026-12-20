import type { TestQuestion } from "../types";
import { reorder } from "./tema-7";

const r = String.raw;

/** Posición final de la respuesta correcta en cada pregunta, para que no quede siempre en el mismo sitio. */
const TARGET: (0 | 1 | 2 | 3)[] = [2, 0, 1, 3, 1, 2, 3, 0, 3, 1, 0, 2, 0, 3, 2, 1];

/** Tema 5. Capacidad. Preguntas propias sobre la teoría del tema, como las cuestiones cortas de examen. */
export const TEMA_5_RAW: TestQuestion[] = [
  {
    id: "p5-carga",
    lesson: "capacidad-carga",
    q: "¿Qué es la carga de un centro de trabajo en un periodo?",
    options: [
      "La suma de las capacidades requeridas por los pedidos del plan",
      "La capacidad que puede ofrecer el centro en ese periodo",
      "La capacidad que necesita un pedido concreto del plan",
      "La parte del tiempo en que el centro está funcionando",
    ],
    answer: 0,
    steps: [
      { say: "Cada pedido necesita unas horas del centro: es su capacidad requerida." },
      { say: "La carga junta todos los pedidos del plan en ese centro y periodo: es la suma de sus capacidades requeridas." },
    ],
  },
  {
    id: "p5-ctue",
    lesson: "capacidad-carga",
    q: "Un centro tiene $T = 80$ h por semana, utilización $U = 0{,}9$ y eficiencia $E = 1{,}1$. ¿Cuál es su capacidad disponible?",
    options: ["$79{,}2$ h estándar", "$72$ h estándar", "$88$ h estándar", "$65{,}5$ h estándar"],
    answer: 0,
    steps: [
      { say: "La capacidad disponible multiplica los tres factores:", tex: r`C = T \cdot U \cdot E` },
      { say: "Con los datos:", tex: r`C = 80 \cdot 0{,}9 \cdot 1{,}1 = 79{,}2` },
    ],
  },
  {
    id: "p5-eficiencia",
    lesson: "capacidad-carga",
    q: "Los operarios de una máquina tienen una eficiencia $E = 1{,}2$. ¿Qué significa?",
    options: [
      "Que cada hora trabajada rinde 1,2 horas estándar",
      "Que la máquina trabaja el 120 % del tiempo disponible",
      "Que la máquina tiene un 20 % de paradas previstas",
      "Que cada hora estándar les cuesta 1,2 horas de reloj",
    ],
    answer: 0,
    steps: [
      { say: "La eficiencia compara lo que rinde el personal con un trabajador estándar." },
      { say: "Con E mayor que 1, en una hora de trabajo hacen más de lo que haría el estándar:", tex: r`1 \text{ h} \cdot 1{,}2 = 1{,}2 \text{ h estándar}` },
    ],
  },
  {
    id: "p5-rccp-nivel",
    lesson: "capacidad-carga",
    q: "¿Qué plan se comprueba con el RCCP (capacidad aproximada)?",
    options: ["El programa maestro de producción", "El plan agregado de toda la empresa", "Las órdenes planificadas del MRP", "La secuencia de trabajos de cada máquina"],
    answer: 0,
    steps: [
      { say: "Cada nivel de planificación tiene su comprobación de capacidad." },
      { say: "El RCCP acompaña al MPS: mira si el programa maestro cabe en los centros clave antes de lanzar el MRP." },
    ],
  },
  {
    id: "p5-cpof-datos",
    lesson: "cpof",
    q: "Además del MPS, ¿qué datos necesita el método CPOF?",
    options: [
      "Las horas por unidad en el taller y el histórico de cada centro",
      "La BoL de cada producto en cada centro de trabajo",
      "Las rutas y los lotes de cada componente fabricado",
      "Las órdenes planificadas y en curso del MRP",
    ],
    answer: 0,
    steps: [
      { say: "El CPOF calcula primero la carga total del taller con un solo tiempo por unidad de cada producto." },
      { say: "Después la reparte entre los centros con el peso que tuvo cada uno en el pasado: necesita su histórico de horas." },
    ],
  },
  {
    id: "p5-cpof-calc",
    lesson: "cpof",
    q: "Un MPS supone $100$ h estándar de carga total. Un centro trabajó $300$ de las $1000$ h del taller el año pasado. ¿Qué carga le asigna el CPOF?",
    options: ["$30$ h estándar", "$3$ h estándar", "$70$ h estándar", "$300$ h estándar"],
    answer: 0,
    steps: [
      { say: "Peso histórico del centro:", tex: r`\%_c = \tfrac{300}{1000} = 0{,}3` },
      { say: "Su parte de la carga total:", tex: r`0{,}3 \cdot 100 = 30` },
    ],
  },
  {
    id: "p5-cpof-limite",
    lesson: "cpof",
    q: "¿Cuándo da un resultado poco fiable el CPOF?",
    options: [
      "Cuando la mezcla de productos cambia mucho respecto al pasado",
      "Cuando el MPS pide la misma cantidad todas las semanas",
      "Cuando la capacidad de cada centro es constante",
      "Cuando los tiempos se miden en horas estándar",
    ],
    answer: 0,
    steps: [
      { say: "El CPOF reparte la carga con los porcentajes del pasado, sin mirar qué hace cada producto en cada centro." },
      { say: "Si ahora se fabrican otros productos en otra proporción, la carga real de cada centro ya no sigue esos porcentajes." },
    ],
  },
  {
    id: "p5-unitario",
    lesson: "bill-of-labor",
    q: "Una operación tiene $30$ min de preparación por lote y $4$ min por pieza, con lotes de $20$. ¿Cuánto tiempo carga cada pieza?",
    options: ["$5{,}5$ min", "$34$ min", "$4$ min", "$1{,}5$ min"],
    answer: 0,
    steps: [
      { say: "La preparación se reparte entre las piezas del lote y se suma al tiempo de cada pieza:", tex: r`\tfrac{s}{Q} + t` },
      { say: "Con los datos:", tex: r`\tfrac{30}{20} + 4 = 1{,}5 + 4 = 5{,}5` },
    ],
  },
  {
    id: "p5-bol-mult",
    lesson: "bill-of-labor",
    q: "Un producto lleva $2$ unidades de K y $1$ de R. En un centro, K carga $4$ min por unidad y R, $2$ min; el producto no pasa por él. ¿Cuánto vale su BoL en ese centro?",
    options: ["$10$ min", "$6$ min", "$8$ min", "$12$ min"],
    answer: 0,
    steps: [
      { say: "Cada componente cuenta tantas veces como lleva el producto:", tex: r`\text{BoL} = \sum n_k \cdot t_k` },
      { say: "Con los datos:", tex: r`2 \cdot 4 + 1 \cdot 2 = 10` },
    ],
  },
  {
    id: "p5-bol-lote",
    lesson: "bill-of-labor",
    q: "Si se duplica el lote de un componente, ¿qué pasa con su tiempo por unidad?",
    options: [
      "Baja la parte de preparación; el tiempo de cada pieza no cambia",
      "Baja a la mitad, porque todo se reparte entre más piezas",
      "Sube, porque cada lote tarda más en hacerse",
      "No cambia, porque el tiempo por pieza es fijo",
    ],
    answer: 0,
    steps: [
      { say: "El tiempo por unidad tiene dos partes:", tex: r`\tfrac{s}{Q} + t` },
      { say: "Al duplicar Q, la primera parte se reduce a la mitad; la segunda sigue igual." },
    ],
  },
  {
    id: "p5-listas-formula",
    lesson: "listas-capacidad",
    q: "Con las listas de capacidad, ¿cómo se obtiene la carga de cada centro y periodo?",
    options: [
      "Multiplicando la traspuesta de la BoL por el MPS",
      "Multiplicando la carga total por el peso histórico",
      "Multiplicando la BoL por la capacidad del centro",
      "Multiplicando el MPS por la eficiencia del centro",
    ],
    answer: 0,
    steps: [
      { say: "La carga de un centro suma, producto a producto, sus horas en el centro por las unidades del MPS:", tex: r`\text{carga}_{c,t} = \sum_p \text{BoL}_{p,c} \cdot \text{MPS}_{p,t}` },
      { say: "Con centros en filas, es la traspuesta de la BoL por el MPS." },
    ],
  },
  {
    id: "p5-listas-calc",
    lesson: "listas-capacidad",
    q: "En un centro, P carga $2$ h por unidad y Q, $1$ h. Una semana el MPS pide $25$ de P y $20$ de Q. ¿Qué carga tiene el centro?",
    options: ["$70$ h", "$45$ h", "$90$ h", "$65$ h"],
    answer: 0,
    steps: [
      { say: "Cada producto aporta sus horas por unidad por sus unidades:", tex: r`\text{carga} = 2 \cdot 25 + 1 \cdot 20` },
      { say: "Sumando:", tex: r`50 + 20 = 70` },
    ],
  },
  {
    id: "p5-sobrecarga",
    lesson: "listas-capacidad",
    q: "Un centro pasa de su capacidad solo una semana y por poco. ¿Qué es lo más razonable?",
    options: [
      "Cubrir la diferencia con horas extra esa semana",
      "Añadir un turno fijo en todas las semanas",
      "Retrasar todo el MPS una semana completa",
      "Comprar otra máquina igual para ese centro",
    ],
    answer: 0,
    steps: [
      { say: "Una sobrecarga pequeña y puntual no justifica cambios que duren todo el horizonte." },
      { say: "Unas horas extra esa semana, o adelantar algo a una semana con hueco, bastan." },
    ],
  },
  {
    id: "p5-adelantar",
    lesson: "listas-capacidad",
    q: "Para que el plan quepa, se adelanta producción a una semana con hueco. ¿Qué coste aparece?",
    options: [
      "El de guardar en inventario lo adelantado",
      "El de las horas extra de la semana nueva",
      "El de entregar tarde a los clientes",
      "El de subcontratar la operación",
    ],
    answer: 0,
    steps: [
      { say: "Lo adelantado se fabrica antes de que haga falta." },
      { say: "Hasta su fecha de entrega se queda en el almacén: el coste es el de mantener ese inventario." },
    ],
  },
  {
    id: "p5-perfil",
    lesson: "perfiles-recursos-crp",
    q: "¿Qué añade el perfil de recursos a las listas de capacidad?",
    options: [
      "Cuántos periodos antes de la entrega se gasta cada carga",
      "La mezcla histórica de productos de cada centro",
      "Las órdenes en curso y el inventario disponible",
      "La eficiencia del personal de cada centro",
    ],
    answer: 0,
    steps: [
      { say: "Las listas de capacidad ponen toda la carga en la semana de entrega del MPS." },
      { say: "El perfil guarda además el desfase de cada operación, y la carga se adelanta al periodo en que se hace de verdad." },
    ],
  },
  {
    id: "p5-finita",
    lesson: "perfiles-recursos-crp",
    q: "En el CRP con carga finita, ¿qué se hace con lo que no cabe en un periodo?",
    options: [
      "Se pasa al siguiente periodo con capacidad libre",
      "Se deja en ese periodo, aunque lo supere",
      "Se quita de la planificación del MRP",
      "Se reparte entre todos los centros del taller",
    ],
    answer: 0,
    steps: [
      { say: "La carga finita no deja que ningún periodo pase de su capacidad." },
      { say: "Lo que sobra se lleva al periodo siguiente con hueco: el plan cabe, aunque algunas órdenes acaban más tarde." },
    ],
  },
];

/** Preguntas con la correcta en su sitio definitivo. */
export const TEMA_5_TARGET = TARGET;
export const TEMA_5: TestQuestion[] = TEMA_5_RAW.map((q, i) => ({ ...q, options: reorder(q.options, q.answer, TARGET[i]!), answer: TARGET[i]! }));
