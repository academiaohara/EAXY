import type { ExerciseDoubts } from "../doubts";
import { pcpDoubts, paso } from "./uni-pcp-comun";

/**
 * illi university; Planificación y Control de la Producción: dudas de alumno de cada ejercicio del cuaderno
 * `pcp4-ejercicios` (Tema 6, MRP; `ejercicios/uni-pcp/MrpApuntes.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const { ejercicio, duda } = pcpDoubts("pcp4");

export const DUDAS_UNI_PCP4: ExerciseDoubts[] = [
  // ── Partes-período y un pedido atrasado ────────────────────────────────
  ejercicio(0, "partes", [
    [1, duda("partes-netas", "¿Por qué sumamos el stock de seguridad a las brutas?", [
      paso("Pensamos que, al final de la semana, deben quedar al menos las de seguridad.", r`EX_t \ge SS`),
      paso("Por eso pedimos las brutas más esas, menos lo que ya tenemos.", r`NN_t = NB_t + SS - (PP_t + EX_{t-1})`),
    ], "El stock de seguridad no se consume: hay que reponerlo como si fuera demanda.")],
    [1, duda("partes-lote-a-lote", "¿Por qué calculamos primero con lote a lote?", [
      paso("Vemos que las reglas de lote agrupan necesidades netas de varias semanas.", r`NN_3;\ NN_4;\ NN_5`),
      paso("Las obtenemos con lote a lote y después decidimos cómo juntarlas.", r`13;\ 25;\ 5`),
    ], "Las netas lote a lote son la materia prima de cualquier regla de lotes.")],
    [1, duda("partes-epp", "¿Qué es el EPP de 24?", [
      paso("Dividimos el coste de un pedido entre el de guardar una unidad una semana.", r`EPP = \tfrac{c_L}{c_h} = 24`),
      paso("Lo comparamos con las partes-período que añadiría juntar la semana 4.", r`1 \cdot 25 = 25 > 24`),
    ], "Se juntan semanas mientras guardar cueste menos que hacer otro pedido.")],
    [1, duda("partes-juntar", "¿Por qué ahora sí compensa juntar?", [
      paso("Calculamos las partes-período de guardar las 5 de la semana 5 una semana.", r`1 \cdot 5 = 5`),
      paso("Vemos que no llegan al EPP.", r`5 \le 24 \Rightarrow 25 + 5 = 30`),
    ], "Guardar 5 unidades una semana es más barato que un pedido más.")],
    [2, duda("partes-brutas-b", "¿Por qué B multiplica por 3 los lanzamientos de A?", [
      paso("Miramos la lista de materiales: cada A lleva 3 de B.", r`A \to 3\,B`),
      paso("Vemos que las brutas de B salen cuando se lanza A, no cuando se entrega.", r`NB_B = 3\,LP_A + D`),
    ], "El componente se necesita en la semana en que se empieza a fabricar el padre.")],
    [2, duda("partes-atrasado", "¿Qué hacemos con un pedido atrasado?", [
      paso("Calculamos la semana en que habría que lanzarlo.", r`2 - 2 = 0`),
      paso("Vemos que es anterior a hoy: no se puede lanzar a tiempo.", r`LP_0`),
    ], "Hay que acelerarlo, reducir el plazo o replanificar A; el MRP solo lo avisa.")],
    [3, duda("partes-ahorro", "¿Por qué el ahorro es 24 − 5?", [
      paso("Vemos que juntar ahorra un lanzamiento.", r`+c_L = 24`),
      paso("Pero guardamos 5 unidades una semana más.", r`-c_h \cdot 5 \cdot 1 = -5`),
    ], "Ahorro neto: 19 €.")],
  ]),
  // ── Dos productos con componentes comunes ──────────────────────────────
  ejercicio(1, "comunes", [
    [1, duda("comunes-a", "¿Por qué se piden 25 y no 15?", [
      paso("Restamos el stock a la entrega.", r`35 - 20 = 15`),
      paso("Añadimos las 10 de seguridad que deben quedar.", r`15 + 10 = 25`),
    ], "La neta repone también el stock de seguridad.")],
    [2, duda("comunes-b", "¿Cómo aguanta B hasta la semana 5?", [
      paso("Sumamos su stock y el pendiente que llega.", r`EX_B:\ 45;\ 45;\ 20;\ 20`),
      paso("Vemos que en la semana 5 la demanda supera lo que queda.", r`26 - 20 = 6`),
    ], "B cubre con stock y pendientes las primeras semanas.")],
    [3, duda("comunes-medio", "¿Por qué B aporta media unidad de C?", [
      paso("Miramos la lista de materiales: cada dos B llevan una C.", r`B \to \tfrac{1}{2}\,C`),
      paso("Multiplicamos por el lanzamiento de B.", r`\tfrac{1}{2} \cdot 6 = 3`),
    ], "Las brutas de C suman lo que piden A, B y la demanda externa.")],
    [3, duda("comunes-c1", "¿Por qué C solo necesita 1 en la semana 2?", [
      paso("Sumamos la bruta y la seguridad.", r`35 + 10 = 45`),
      paso("Restamos lo que hay.", r`45 - 44 = 1`),
    ], "El stock casi cubre la demanda externa; falta una unidad.")],
    [4, duda("comunes-d", "¿Por qué D solo depende de A?", [
      paso("Miramos la lista de materiales: D solo aparece debajo de A.", r`A \to D`),
      paso("Vemos que sus brutas son los lanzamientos de A.", r`NB_D = LP_A`),
    ], "Un componente solo hereda la demanda de sus padres.")],
    [5, duda("comunes-e", "¿Por qué E pide todo lo que usa?", [
      paso("Vemos que su existencia ya está en el stock de seguridad.", r`EX_E = SS`),
      paso("Vemos que cualquier consumo tiene que reponerse entero.", r`NN_E = NB_E`),
    ], "Sin stock libre, cada bruta se convierte en un pedido igual.")],
  ]),
  // ── Comparar reglas de lote ────────────────────────────────────────────
  ejercicio(2, "reglas", [
    [1, duda("reglas-ss", "¿Por qué no contamos el stock de seguridad?", [
      paso("Vemos que las tres reglas guardan el mismo stock de seguridad.", r`SS \text{ igual en todas}`),
      paso("Vemos que al comparar, ese coste se anula.", r`\Delta = 0`),
    ], "Para elegir regla solo importa lo que cambia entre ellas.")],
    [2, duda("reglas-poq", "¿Qué es δ en la fórmula del POQ?", [
      paso("Calculamos la demanda media por semana de C.", r`\delta = \tfrac{54}{5} = 10{,}8`),
      paso("La usamos para saber cuántas semanas agrupar.", r`\sqrt{\tfrac{2 \cdot 27}{10{,}8 \cdot 1}} = 2{,}24 \to 3`),
    ], "El POQ dice cuántas semanas de demanda cubre cada lote.")],
    [3, duda("reglas-e", "¿Por qué E agrupa también tres semanas?", [
      paso("Calculamos su POQ con su demanda media.", r`\sqrt{\tfrac{54}{6{,}2}} = 2{,}95`),
      paso("Redondeamos hacia arriba.", r`2{,}95 \to 3`),
    ], "Cada componente tiene su POQ según su demanda.")],
    [4, duda("reglas-pp-c", "¿Por qué C no junta las 50 de la semana 3 con la de la 2?", [
      paso("Calculamos lo que costaría guardarlas una semana.", r`1 \cdot 50 = 50`),
      paso("Lo comparamos con el EPP.", r`50 > 27`),
    ], "Guardar 50 unidades cuesta más que un pedido nuevo.")],
    [5, duda("reglas-gana", "¿Por qué gana partes-período?", [
      paso("Comparamos los tres costes.", r`135;\ 116;\ 90`),
      paso("Vemos que partes-período ajusta cada lote según el coste real de guardar.", r`pp \le EPP`),
    ], "Partes-período equilibra pedidos y stock lote a lote; aquí es la más barata.")],
  ]),
  // ── Un componente en dos niveles ───────────────────────────────────────
  ejercicio(3, "niveles", [
    [1, duda("niveles-bajo", "¿Por qué B se calcula al final?", [
      paso("Vemos que B cuelga de A y también de C, que ya está en el nivel 1: su nivel más bajo es el 2.", r`A\ 0;\ C\ 1;\ B\ 2`),
      paso("Calculamos B cuando ya conocemos todos sus padres.", r`NB_B = 2\,LP_A + 3\,LP_C + D`),
    ], "Cada artículo va en su nivel más bajo para sumar toda su demanda de una vez.")],
    [2, duda("niveles-minimo", "¿Qué pasa con las 2 que sobran del lote mínimo?", [
      paso("Subimos la neta de 5 al mínimo de 7.", r`5 \to 7`),
      paso("Vemos que las 2 de más quedan en stock para la semana siguiente.", r`7 - 5 = 2`),
    ], "Lo que sobra de un lote reduce las netas de después.")],
    [3, duda("niveles-delta", "¿De dónde sale δ = 17/5?", [
      paso("Sumamos las netas de C en el horizonte.", r`8 + 9 = 17`),
      paso("Dividimos entre las cinco semanas.", r`\tfrac{17}{5} = 3{,}4`),
    ], "Es la demanda media por semana de C.")],
    [4, duda("niveles-lote", "¿Por qué un lote de 17 en la semana 2?", [
      paso("Vemos que el POQ de 3 semanas cubre de la 2 a la 4.", r`8 + 0 + 9 = 17`),
      paso("Lo lanzamos una semana antes, por su plazo.", r`LP_{C,1} = 17`),
    ], "El lote junta las necesidades de las tres semanas que cubre el POQ.")],
    [5, duda("niveles-65", "¿Por qué B necesita 65 en la semana 1?", [
      paso("Sumamos lo que piden los lanzamientos de A y de C en esa semana.", r`2 \cdot 7 + 3 \cdot 17`),
      paso("Calculamos.", r`14 + 51 = 65`),
    ], "B se usa en A y en C, y los dos se lanzan en la semana 1.")],
    [5, duda("niveles-par", "¿Por qué se piden 10 y no 9?", [
      paso("Leemos que B se pide en lotes pares.", r`9 \to 10`),
      paso("Lo lanzamos dos semanas antes.", r`LP_{B,2} = 10`),
    ], "La restricción de lote sube la neta al siguiente par.")],
  ]),
  // ── Ocho semanas con varias reglas ─────────────────────────────────────
  ejercicio(4, "ocho", [
    [1, duda("ocho-delta", "¿Por qué δ se calcula con las ocho semanas?", [
      paso("Sumamos las netas de A en el horizonte.", r`190 + 220 + 230 = 640`),
      paso("Dividimos entre las ocho semanas.", r`\tfrac{640}{8} = 80`),
    ], "La demanda media se calcula sobre todo el horizonte.")],
    [2, duda("ocho-poq", "¿Por qué el lote de A es de 640?", [
      paso("Calculamos el POQ.", r`\sqrt{\tfrac{2 \cdot 720}{80 \cdot 2}} = 3`),
      paso("Juntamos las tres semanas que quedan.", r`190 + 220 + 230 = 640`),
    ], "El POQ de 3 cubre de la semana 6 a la 8 con un solo lote.")],
    [3, duda("ocho-b", "¿Por qué B lanza 350 si solo necesita 140?", [
      paso("Leemos que B tiene un lote mínimo de 350.", r`140 \to 350`),
      paso("Vemos que el sobrante cubre parte de las semanas siguientes.", r`350 - 140 = 210`),
    ], "El lote mínimo obliga a pedir 350 aunque se necesite menos.")],
    [4, duda("ocho-z", "¿Por qué la semana 5 de Z suma tanto?", [
      paso("Sumamos lo que se lanza en esa semana: A, B y la demanda externa.", r`640 + 350 + 100`),
      paso("Calculamos.", r`= 1090`),
    ], "Los lotes grandes de los padres se acumulan en la misma semana del componente.")],
    [4, duda("ocho-stock", "¿Cómo aguanta Z las cuatro primeras semanas?", [
      paso("Restamos al stock lo que se usa cada semana.", r`EX_{Z,4} = 150`),
      paso("Vemos que en la semana 5 ya no llega.", r`1090 + 50 - 150 = 990`),
    ], "El stock inicial cubre hasta la semana 4.")],
    [4, duda("ocho-pp", "¿Por qué no se junta también la semana 8?", [
      paso("Sumamos las partes-período de guardar la semana 8 tres semanas.", r`300 + 3 \cdot 100 = 600`),
      paso("Lo comparamos con el EPP.", r`600 > 400`),
    ], "Se para de juntar cuando guardar cuesta más que un pedido.")],
    [4, duda("ocho-minimo", "¿De dónde sale el mínimo de 150?", [
      paso("Leemos que Z tiene un lote mínimo de 150.", r`100 \to 150`),
      paso("Lo lanzamos una semana antes.", r`LP_{Z,7} = 150`),
    ], "La última neta es menor que el mínimo y se redondea a él.")],
  ]),
];
