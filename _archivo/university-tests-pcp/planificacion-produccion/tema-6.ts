import type { TestQuestion } from "../types";
import { reorder } from "./tema-7";

const r = String.raw;

/** Posición final de la respuesta correcta en cada pregunta, para que no quede siempre en el mismo sitio. */
const TARGET: (0 | 1 | 2 | 3)[] = [1, 3, 0, 2, 2, 0, 3, 1, 0, 2, 1, 3, 0, 2, 3];

/** Tema 6. MRP. Preguntas propias sobre la teoría del tema, como las cuestiones cortas de examen. */
export const TEMA_6_RAW: TestQuestion[] = [
  {
    id: "p4-dependiente",
    lesson: "lista-materiales-explosion",
    q: "¿Qué tipo de demanda tienen los componentes de un producto final?",
    options: [
      "Dependiente: se calcula con el plan del producto",
      "Independiente: se prevé con los datos del mercado",
      "Dependiente: se prevé con el histórico de ventas",
      "Independiente: la fija el programa maestro",
    ],
    answer: 0,
    steps: [
      { say: "La demanda del producto final viene del mercado y hay que preverla." },
      { say: "La de sus componentes sale de multiplicar el plan del producto por la lista de materiales: se calcula, no se prevé." },
    ],
  },
  {
    id: "p4-nivel-bajo",
    lesson: "lista-materiales-explosion",
    q: "Un componente aparece en el nivel 1 y en el nivel 2 de la lista de materiales. ¿En qué nivel se calcula su tabla MRP?",
    options: [
      "En el nivel 2, el más bajo en que aparece",
      "En el nivel 1, el primero en que aparece",
      "En los dos niveles, con una tabla en cada uno",
      "En el nivel 0, junto con el producto final",
    ],
    answer: 0,
    steps: [
      { say: "Sus brutas vienen de todos sus padres, y uno de ellos está en el nivel 1." },
      { say: "Ese padre no se conoce hasta calcular el nivel 1: el componente se calcula una sola vez, en su nivel más bajo." },
    ],
  },
  {
    id: "p4-bruta-hijo",
    lesson: "lista-materiales-explosion",
    q: "Cada P lleva 3 R. P lanza 20 unidades en la semana 3 y R tiene una demanda externa de 5 en esa semana. ¿Cuáles son las necesidades brutas de R en la semana 3?",
    options: ["$65$ unidades", "$60$ unidades", "$20$ unidades", "$25$ unidades"],
    answer: 0,
    steps: [
      { say: "Las brutas del hijo son los lanzamientos del padre por la cantidad, más la demanda externa:", tex: r`NB_R = 3 \cdot LP_P + D` },
      { say: "Con los datos:", tex: r`NB_R = 3 \cdot 20 + 5 = 65` },
    ],
  },
  {
    id: "p4-nn",
    lesson: "tabla-mrp",
    q: "En un periodo, las brutas son $40$, el stock de seguridad $10$, llega un pedido pendiente de $15$ y del periodo anterior quedan $20$. ¿Cuál es la necesidad neta?",
    options: ["$15$ unidades", "$5$ unidades", "$30$ unidades", "$35$ unidades"],
    answer: 0,
    steps: [
      { say: "La neta compara lo que hace falta con lo que ya se tiene:", tex: r`NN = \max\{0;\ NB + SS - (PP + EX_{t-1})\}` },
      { say: "Con los datos:", tex: r`NN = 40 + 10 - (15 + 20) = 15` },
    ],
  },
  {
    id: "p4-ex",
    lesson: "tabla-mrp",
    q: "Del periodo anterior quedan $10$ unidades, se reciben $50$ y las brutas son $45$. ¿Cuántas existencias quedan al final?",
    options: ["$15$ unidades", "$5$ unidades", "$60$ unidades", "$105$ unidades"],
    answer: 0,
    steps: [
      { say: "Las existencias suman lo que había y lo que llega, y restan lo que se entrega:", tex: r`EX_t = EX_{t-1} + PP_t + RP_t - NB_t` },
      { say: "Con los datos:", tex: r`EX = 10 + 50 - 45 = 15` },
    ],
  },
  {
    id: "p4-lp",
    lesson: "tabla-mrp",
    q: "Un artículo con tiempo de suministro de $2$ semanas necesita recibir $60$ unidades en la semana 5. ¿Cuándo se lanza el pedido?",
    options: ["En la semana 3", "En la semana 7", "En la semana 5", "En la semana 4"],
    answer: 0,
    steps: [
      { say: "El pedido tarda el tiempo de suministro en llegar." },
      { say: "Se lanza esas semanas antes de la recepción:", tex: r`5 - 2 = 3` },
    ],
  },
  {
    id: "p4-atrasado",
    lesson: "tabla-mrp",
    q: "Según la tabla MRP, un lanzamiento tendría que hacerse antes del periodo 1. ¿Qué significa?",
    options: [
      "Es un pedido atrasado: así no llega a tiempo",
      "Se lanza en el periodo 1 y llega a tiempo",
      "Se borra esa necesidad del plan de pedidos",
      "Lo cubre siempre el stock de seguridad",
    ],
    answer: 0,
    steps: [
      { say: "El lanzamiento va un tiempo de suministro antes de la recepción." },
      { say: "Si ese momento ya ha pasado, el pedido no llega a tiempo: hay que acortar el suministro, usar el stock de seguridad o mover el MPS." },
    ],
  },
  {
    id: "p4-poq",
    lesson: "tipos-lote",
    q: "Las netas suman $200$ en $8$ periodos, lanzar cuesta $100$ € y guardar $1$ € por unidad y periodo. ¿Cuántos periodos cubre cada lote del POQ, redondeando hacia arriba?",
    options: ["$3$ periodos", "$2$ periodos", "$8$ periodos", "$1$ periodo"],
    answer: 0,
    steps: [
      { say: "Primero la demanda neta media:", tex: r`\delta = \tfrac{200}{8} = 25` },
      { say: "Después los periodos por pedido:", tex: r`\text{POQ} = \sqrt{\tfrac{2 \cdot 100}{25 \cdot 1}} = 2{,}83 \to 3` },
    ],
  },
  {
    id: "p4-epp",
    lesson: "tipos-lote",
    q: "Lanzar un pedido cuesta $30$ € y guardar una unidad un periodo, $0{,}5$ €. ¿Cuál es el punto de equilibrio EPP de la regla partes-período?",
    options: ["$60$ unidades·periodo", "$15$ unidades·periodo", "$30$ unidades·periodo", "$120$ unidades·periodo"],
    answer: 0,
    steps: [
      { say: "El EPP es la posesión que cuesta lo mismo que un lanzamiento:", tex: r`EPP = \tfrac{c_L}{c_h}` },
      { say: "Con los datos:", tex: r`EPP = \tfrac{30}{0{,}5} = 60` },
    ],
  },
  {
    id: "p4-pp-grupo",
    lesson: "tipos-lote",
    q: "Las netas de tres periodos seguidos son $20$, $15$ y $10$, y el EPP es $40$. ¿Qué lote pide la regla partes-período en el primero?",
    options: ["$45$ unidades", "$35$ unidades", "$20$ unidades", "$30$ unidades"],
    answer: 0,
    steps: [
      { say: "Se suma lo que cuesta guardar cada neta hasta su periodo:", tex: r`pp(2) = 1 \cdot 15 = 15;\ pp(3) = 15 + 2 \cdot 10 = 35` },
      { say: "Las dos sumas quedan por debajo de 40, así que se juntan los tres periodos:", tex: r`20 + 15 + 10 = 45` },
    ],
  },
  {
    id: "p4-lote-min",
    lesson: "tipos-lote",
    q: "Un artículo se pide lote a lote con un mínimo de $350$. Si la neta de un periodo es $140$, ¿cuánto se recibe?",
    options: ["$350$ unidades", "$140$ unidades", "$490$ unidades", "$210$ unidades"],
    answer: 0,
    steps: [
      { say: "El lote mínimo se aplica después de calcular la neta:", tex: r`RP = \max(140;\ 350) = 350` },
      { say: "Las 210 que sobran quedan en existencias y reducen las netas siguientes." },
    ],
  },
  {
    id: "p4-l4l",
    lesson: "tipos-lote",
    q: "¿Qué ventaja tiene pedir lote a lote?",
    options: [
      "No guarda nada aparte del stock de seguridad",
      "Lanza el menor número posible de pedidos",
      "Junta las netas de varios periodos seguidos",
      "Evita los pedidos atrasados al empezar",
    ],
    answer: 0,
    steps: [
      { say: "Lote a lote pide justo la neta de cada periodo." },
      { say: "Las existencias quedan en el stock de seguridad y no se paga posesión de más, aunque se lanzan muchos pedidos." },
    ],
  },
  {
    id: "p4-coste",
    lesson: "mrp-varios-niveles",
    q: "Para comparar dos tipos de lote de un mismo artículo, ¿qué hay que contar?",
    options: [
      "Los lanzamientos y la posesión de más de cada uno",
      "Solo el número de lanzamientos de cada uno",
      "Solo el stock de seguridad que guarda cada uno",
      "El precio de compra de las unidades pedidas",
    ],
    answer: 0,
    steps: [
      { say: "Cada regla cambia cuántos pedidos se lanzan y cuánto se adelanta." },
      { say: "El coste suma las dos cosas:", tex: r`n \cdot c_L + c_h \cdot \text{unidades·periodo}` },
    ],
  },
  {
    id: "p4-cascada",
    lesson: "mrp-varios-niveles",
    q: "Un artículo padre pasa de lote a lote a POQ. ¿Qué les pasa a las brutas de sus hijos?",
    options: [
      "Se juntan en menos periodos y son mayores",
      "No cambian, porque solo dependen del MPS",
      "Se reparten en más periodos y son menores",
      "Desaparecen, porque el padre ya tiene stock",
    ],
    answer: 0,
    steps: [
      { say: "Las brutas del hijo salen de los lanzamientos del padre." },
      { say: "Con POQ el padre lanza menos veces y más cantidad: el hijo recibe brutas grandes en pocos periodos." },
    ],
  },
  {
    id: "p4-poq-pp",
    lesson: "mrp-varios-niveles",
    q: "¿En qué se diferencian el POQ y la regla partes-período?",
    options: [
      "El POQ cuenta periodos; el PP mira las cantidades",
      "El POQ usa el EPP; el PP usa el lote económico",
      "El POQ redondea las netas; el PP no las cambia",
      "El POQ es para compras; el PP para fabricar",
    ],
    answer: 0,
    steps: [
      { say: "El POQ fija de antemano cuántos periodos cubre cada lote, sean grandes o pequeñas sus netas." },
      { say: "El PP va sumando lo que cuesta guardar cada neta y para cuando pasa del EPP: depende de las cantidades." },
    ],
  },
];

/** Preguntas con la correcta en su sitio definitivo. */
export const TEMA_6_TARGET = TARGET;
export const TEMA_6: TestQuestion[] = TEMA_6_RAW.map((q, i) => ({ ...q, options: reorder(q.options, q.answer, TARGET[i]!), answer: TARGET[i]! }));
