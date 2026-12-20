import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { loadFigure } from "./secuenciacion-figuras";
import type { Job, Product, Route } from "../../uni-pcp/seq";
import { RULES, dispatchWalk, flowShopWalk, jobShopWalk, rotWalk } from "../../uni-pcp/seq-walk";
import {
  cdsWalk,
  dominatedWalks,
  formulaTimesWalk,
  indexWalks,
  jacksonWalks,
  kauffmanWalk,
  latenessWalk,
  palmerWalk,
  setupFormulaWalk,
  type LoadOrder,
} from "../../uni-pcp/seq-tables";
import { jobShop } from "../../uni-pcp/seq";
import { StatementTable } from "../statement-table";

/**
 * Problemas del Tema 7 (Secuenciación de tareas) de Planificación y Control de la Producción. Son problemas de examen de
 * la asignatura con el enunciado redactado de nuevo («Problemas de repaso; N»); los números se han comprobado con
 * `uni-pcp/seq.ts`. Van ordenados por tipo de problema (`kind`). Los programas se construyen dentro de su paso (`walk`): el Gantt
 * decisión a decisión, con la cola de trabajos y la regla de cada elección, o la tabla de arranques casilla a casilla.
 */

const r = String.raw;
const METODO = "Elegir el método";
const UNA = "Reglas en una máquina";
const RATIO = "Ratio crítico";
const PREP = "Tiempos de preparación";
const FLOW = "Flow shop";
const JOB = "Job shop";
const CARGA = "Carga de máquinas";

const JOBS = (n: number) => Array.from({ length: n }, (_, i) => `J${i + 1}`);

// Datos de los programas que se construyen paso a paso
const LLEGADAS: Job[] = [
  { t: 7, r: 20, d: 25 },
  { t: 4, r: 0, d: 25 },
  { t: 7, r: 0, d: 10 },
  { t: 5, r: 5, d: 20 },
  { t: 3, r: 9, d: 25 },
];
const COVERT: Job[] = [
  { t: 37, d: 49, w: 1 },
  { t: 27, d: 36, w: 5 },
  { t: 1, d: 1, w: 1 },
  { t: 28, d: 37, w: 5 },
];
const MIX: Job[] = [
  { t: 7, d: 8, w: 2 },
  { t: 3, d: 17, w: 2 },
  { t: 2, d: 11, w: 1 },
  { t: 5, d: 18, w: 2 },
  { t: 8, d: 29, w: 4 },
  { t: 3, d: 7, w: 1 },
];
// Ratio crítico en minutos desde las 8:00 del día 1.
const RATIO_JOBS: Job[] = [
  { t: 500, d: 1680 },
  { t: 500, d: 1440 },
  { t: 187.5, d: 1800 },
  { t: 300, d: 840 },
  { t: 400, d: 1320 },
];
const ALMACEN: Product[] = [
  { lot: 200, stock: 120, demand: 20, make: 2 },
  { lot: 150, stock: 90, demand: 10, make: 3 },
  { lot: 300, stock: 200, demand: 40, make: 2.5 },
  { lot: 100, stock: 60, demand: 15, make: 1.5 },
];
const DIEZ = Array.from({ length: 10 }, (_, k) => [8 - Math.abs(k - 4), k % 2 === 1 ? 2 : 3, Math.abs(k - 4)]);
const CUATRO = [
  [2, 3, 0, 1],
  [1, 1, 3, 4],
  [3, 2, 5, 2],
  [3, 0, 4, 3],
];
const OCHO: Route[] = [
  { ops: [{ m: 1, t: 9 }, { m: 0, t: 11 }] },
  { ops: [{ m: 0, t: 1 }, { m: 1, t: 3 }] },
  { ops: [{ m: 0, t: 3 }, { m: 1, t: 2 }] },
  { ops: [{ m: 0, t: 3 }] },
  { ops: [{ m: 1, t: 2 }] },
  { ops: [{ m: 0, t: 2 }, { m: 1, t: 1 }] },
  { ops: [{ m: 1, t: 1 }] },
  { ops: [{ m: 1, t: 4 }, { m: 0, t: 3 }] },
];
const CINCO: Route[] = [
  { ops: [{ m: 0, t: 3 }, { m: 1, t: 3 }] },
  { ops: [{ m: 1, t: 3 }, { m: 0, t: 1 }] },
  { ops: [{ m: 1, t: 1 }, { m: 0, t: 1 }] },
  { ops: [{ m: 0, t: 3 }, { m: 1, t: 2 }] },
  { ops: [{ m: 0, t: 1 }] },
];

const PINTURA = [
  [null, 0, 4, 5, 8],
  [0, null, 0, 3, 6],
  [5, 2, null, 0, 4],
  [7, 8, 9, null, 10],
  [9, 12, 10, 11, null],
];
const PINTURA_K = kauffmanWalk(PINTURA);
const FORMULA_T = [8, 4, 16, 8, 2];
const FORMULA_S = setupFormulaWalk(
  5,
  (i, j) => (Math.max(FORMULA_T[i]!, FORMULA_T[j]!) / Math.min(FORMULA_T[i]!, FORMULA_T[j]!)) ** (Math.min(i, j) + 1),
  30,
  (i, j) => ({
    sym: r`s_{ij} = \left(\tfrac{\max(t_i;\ t_j)}{\min(t_i;\ t_j)}\right)^{\min(i;\ j)}`,
    num: r`s_{${i + 1}${j + 1}} = \left(\tfrac{${Math.max(FORMULA_T[i]!, FORMULA_T[j]!)}}{${Math.min(FORMULA_T[i]!, FORMULA_T[j]!)}}\right)^{${i + 1}} = ${(Math.max(FORMULA_T[i]!, FORMULA_T[j]!) / Math.min(FORMULA_T[i]!, FORMULA_T[j]!)) ** (i + 1)}`,
  }),
);
const FORMULA_K = kauffmanWalk(FORMULA_S.S);
const DIEZ_W = dominatedWalks(DIEZ);
const CUATRO_CDS = [1, 2, 3].map((k) => cdsWalk(CUATRO, k));
const CUATRO_PALMER = palmerWalk(CUATRO);
const OCHO_DUE = [17, 18, 21, 10, 20, 20, 19, 24];
const OCHO_J = jacksonWalks(OCHO);
const CINCO_J = jacksonWalks(CINCO);
const PEDIDOS: LoadOrder[] = [
  { n: 50, cost: [[10, 60], [13, 70]], time: [[10, 6], [13, 7]] },
  { n: 25, cost: [[11, 65], [8, 70]], time: [[8, 7], [5, 7]] },
  { n: 100, cost: [[60, 60], [40, 55]], time: [[5, 6], [8, 5]] },
  { n: 75, cost: [[13, 60], [25, 65]], time: [[11, 6], [14, 6]] },
  { n: 100, cost: [[14, 120], [19, 100]], time: [[4, 10], [8, 13]] },
  { n: 80, cost: [[11, 70], [15, 80]], time: [[6, 8], [9, 7]] },
];
const INDICES = indexWalks(PEDIDOS, [2000, 1500]);

/** Filas del enunciado de un job shop: cada operación como «M2; 9» y, si se dan, las entregas. */
const routeRows = (routes: readonly Route[], due?: readonly number[]) =>
  routes.map((route, i) => ({
    label: `J${i + 1}`,
    cells: [...[0, 1].map((k) => (route.ops[k] ? `M${route.ops[k]!.m + 1}; ${route.ops[k]!.t}` : "")), ...(due ? [due[i]!] : [])],
  }));

export const SECUENCIACION_EXERCISES: ExerciseSpec[] = [
  // ── Elegir el método ───────────────────────────────────────────────────
  {
    title: "Qué algoritmo usar según la notación",
    level: "basico",
    lesson: 1,
    source: "Problemas de repaso; 1",
    kind: METODO,
    statement: (
      <>
        <p>Indica qué método de los vistos en el tema usarías para resolver cada problema:</p>
        <p>a) ⟨n; 2; G; Cmax⟩; b) ⟨n; 1; ·; Cmax⟩; c) ⟨n; 2; F; Cmax⟩; d) ⟨n; m; F; Cmax⟩; e) ⟨n; 1; ·; Lmax⟩.</p>
      </>
    ),
    steps: [
      {
        part: "a) Dos máquinas, job shop",
        tex: r`G,\ m = 2,\ C_{\max} \Rightarrow \text{Jackson}`,
        say: "Cada trabajo tiene su ruta en dos máquinas y se quiere acabar cuanto antes: es el caso de Jackson.",
      },
      {
        part: "b) Una máquina, makespan",
        tex: r`C_{\max} = \sum t_i \Rightarrow \text{cualquier orden}`,
        say: "En una máquina sin llegadas ni preparaciones el último acaba siempre en la suma de tiempos: vale cualquier orden.",
      },
      {
        part: "c) Dos máquinas en línea",
        tex: r`F,\ m = 2,\ C_{\max} \Rightarrow \text{Johnson}`,
        say: "Todos los trabajos en el mismo orden por dos máquinas: la regla de Johnson da el óptimo.",
      },
      {
        part: "d) m máquinas en línea",
        tex: r`F,\ m > 2,\ C_{\max} \Rightarrow \text{CDS (o Palmer, NEH)}`,
        say: "Con más de dos máquinas no hay regla exacta sencilla: se usa una heurística como CDS.",
      },
      {
        part: "e) Una máquina, retraso máximo",
        tex: r`L_{\max} \Rightarrow \text{EDD}`,
        say: "El retraso máximo se minimiza ordenando por fecha de entrega.",
      },
    ],
    answer: "a) Jackson; b) cualquier orden; c) Johnson; d) CDS; e) EDD",
    answerTex: r`\text{Jackson};\ \text{cualquiera};\ \text{Johnson};\ \text{CDS};\ \text{EDD}`,
  },

  // ── Reglas en una máquina ──────────────────────────────────────────────
  {
    title: "FIFO, SPT y LPT con llegadas",
    level: "medio",
    lesson: 2,
    source: "Problemas de repaso; 2",
    kind: UNA,
    statement: (
      <>
        <p>Cinco trabajos llegan a una máquina en los instantes r, con duración t y fecha de entrega d (en horas):</p>
        <StatementTable
          corner="Trabajo"
          head={JOBS(5)}
          rows={[
            { label: "r", cells: LLEGADAS.map((j) => j.r) },
            { label: "t", cells: LLEGADAS.map((j) => j.t) },
            { label: "d", cells: LLEGADAS.map((j) => j.d) },
          ]}
        />
        <p>Programa los trabajos con las reglas FIFO, SPT y LPT (cada vez que la máquina queda libre, se elige entre los que ya han llegado) y calcula para cada una la tardanza total y el flujo medio.</p>
      </>
    ),
    steps: [
      {
        part: "FIFO",
        say: "Por orden de llegada: cada vez que la máquina queda libre, va el que llegó antes.",
        walk: dispatchWalk(LLEGADAS, RULES.fifo(LLEGADAS), { tmax: 28, step: 4, due: true }),
      },
      {
        tex: r`\sum T = T_3 + T_1 = (11 - 10) + (27 - 25) = 3;\quad \bar F = \tfrac{7 + 4 + 11 + 11 + 10}{5} = 8{,}6`,
        say: "Llegan tarde J₃ y J₁. El flujo de cada uno es su fin menos su llegada.",
      },
      {
        part: "SPT",
        say: "Ahora, de los que han llegado, va el más corto.",
        walk: dispatchWalk(LLEGADAS, RULES.spt(LLEGADAS), { tmax: 28, step: 4, due: true }),
      },
      {
        tex: r`\sum T = 1 + 2 = 3;\quad \bar F = \tfrac{7 + 4 + 11 + 14 + 5}{5} = 8{,}2`,
        say: "Siguen llegando tarde J₃ y J₁, pero el flujo medio baja.",
      },
      {
        part: "LPT",
        say: "Y con LPT, de los que han llegado, el más largo.",
        walk: dispatchWalk(LLEGADAS, RULES.lpt(LLEGADAS), { tmax: 28, step: 4, due: true }),
      },
      {
        tex: r`\sum T = T_1 = 2;\quad \bar F = \tfrac{7 + 16 + 7 + 7 + 10}{5} = 9{,}4`,
        say: "Solo llega tarde J₁, pero el flujo medio es el peor de los tres.",
      },
    ],
    answer: "FIFO: T = 3; F̄ = 8,6. SPT: T = 3; F̄ = 8,2. LPT: T = 2; F̄ = 9,4",
    answerTex: r`\text{FIFO}: 3;\ 8{,}6\quad \text{SPT}: 3;\ 8{,}2\quad \text{LPT}: 2;\ 9{,}4`,
  },
  {
    title: "SPT, WSPT, EDD y Moore-Hodgson con los mismos datos",
    level: "medio",
    lesson: 2,
    source: "Problemas de repaso; 3",
    kind: UNA,
    statement: (
      <>
        <p>Seis trabajos esperan en una máquina, todos disponibles desde el instante 0 (tiempos en días):</p>
        <StatementTable
          corner="Trabajo"
          head={JOBS(6)}
          rows={[
            { label: "t", cells: MIX.map((j) => j.t) },
            { label: "d", cells: MIX.map((j) => j.d) },
            { label: "w", cells: MIX.map((j) => j.w) },
          ]}
        />
        <p>Da la secuencia que minimiza: a) la suma de los fines; b) la suma ponderada de los fines; c) la tardanza máxima; d) el número de trabajos retrasados. Calcula en cada caso el valor del objetivo.</p>
      </>
    ),
    steps: [
      {
        part: "a) SPT",
        say: "Programamos de menor a mayor duración; J₂ y J₆ empatan y da igual su orden.",
        walk: dispatchWalk(MIX, RULES.spt(MIX), { tmax: 28, step: 4 }),
      },
      {
        tex: r`C = 2,\ 5,\ 8,\ 13,\ 20,\ 28 \Rightarrow \sum C_i = 76`,
        say: "Sumamos los fines acumulados.",
      },
      {
        part: "b) WSPT",
        say: "Programamos por el cociente tiempo entre peso, de menor a mayor.",
        walk: dispatchWalk(MIX, RULES.wspt(MIX), { tmax: 28, step: 4 }),
      },
      {
        tex: r`\sum w_i C_i = 2\cdot 3 + 1\cdot 5 + 4\cdot 13 + 2\cdot 18 + 1\cdot 21 + 2\cdot 28 = 176`,
        say: "Multiplicamos cada fin por su peso y sumamos.",
      },
      {
        part: "c) EDD",
        say: "Programamos por fecha de entrega.",
        walk: dispatchWalk(MIX, RULES.edd(MIX), { tmax: 28, step: 4, due: true }),
      },
      {
        tex: r`C = 3,\ 10,\ 12,\ 15,\ 20,\ 28;\quad T = 0,\ 2,\ 1,\ 0,\ 2,\ 0 \Rightarrow T_{\max} = 2`,
        say: "Comparamos cada fin con su entrega: la mayor tardanza es 2.",
      },
      {
        part: "d) Moore-Hodgson",
        tex: r`J_6\,(C = 3) \to J_1\,(C = 10 > 8) \Rightarrow \text{fuera } J_1\ (t = 7)`,
        say: "Recorremos la secuencia EDD. J₁ es el primero que llega tarde; el más largo hasta él es el propio J₁, y lo mandamos al final.",
      },
      {
        tex: r`J_6 - J_3 - J_2 - J_4 - J_5 - J_1:\ C = 3,\ 5,\ 8,\ 13,\ 21,\ 28 \Rightarrow \sum R_i = 1`,
        say: "Los demás ya llegan a tiempo, y solo J₁ llega tarde.",
      },
    ],
    answer: "SPT: ΣC = 76; WSPT: ΣwC = 176; EDD: Tmax = 2; Moore-Hodgson: 1 retrasado",
    answerTex: r`\sum C_i = 76;\ \sum w_i C_i = 176;\ T_{\max} = 2;\ \sum R_i = 1`,
  },
  {
    title: "Regla COVERT paso a paso",
    level: "reto",
    lesson: 3,
    source: "Problemas de repaso; 4",
    kind: UNA,
    statement: (
      <>
        <p>
          La regla COVERT secuencia una máquina así. Sea TT la suma de todos los tiempos, RT la de los que faltan por programar y ST el inicio del
          siguiente. Para cada trabajo pendiente se calcula una prioridad: PR = 1 si d ≤ ST + t; PR = (TT − d)/(RT − t) si d &gt; ST + t y d &lt; TT; PR = 0
          si d ≥ TT. Se programa el de mayor PR · w/t, se actualizan RT y ST y se repite.
        </p>
        <StatementTable
          caption="Datos (días)"
          corner="Trabajo"
          head={JOBS(4)}
          rows={[
            { label: "t", cells: COVERT.map((j) => j.t) },
            { label: "d", cells: COVERT.map((j) => j.d) },
            { label: "w", cells: COVERT.map((j) => j.w) },
          ]}
        />
        <p>Da la secuencia COVERT y los trabajos que llegan tarde.</p>
      </>
    ),
    steps: [
      {
        tex: r`TT = 37 + 27 + 1 + 28 = 93;\quad ST = 0,\ RT = 93`,
        say: "Sumamos los tiempos. Al principio no hay nada programado.",
      },
      {
        say: "En cada elección calculamos la prioridad de los que faltan con el inicio ST y lo que queda RT, y va el de mayor PR · w / t.",
        walk: dispatchWalk(COVERT, RULES.covert(COVERT), { tmax: 96, step: 12, due: true }),
      },
      {
        tex: r`C = 1,\ 28,\ 56,\ 93;\quad L_4 = 56 - 37 = 19;\ L_1 = 93 - 49 = 44`,
        say: "Leemos los fines en el Gantt: J₃ y J₂ llegan a tiempo; J₄ y J₁ llegan tarde.",
      },
    ],
    answer: "J3 – J2 – J4 – J1; llegan tarde J4 (19 días) y J1 (44 días)",
    answerTex: r`J_3 - J_2 - J_4 - J_1;\ \text{tarde } J_4,\ J_1`,
  },

  // ── Ratio crítico ──────────────────────────────────────────────────────
  {
    title: "Ratio crítico con pedidos y fechas de entrega",
    level: "medio",
    lesson: 3,
    source: "Problemas de repaso; 5",
    kind: RATIO,
    statement: (
      <>
        <p>Un taller trabaja sin parar. Son las 8:00 del día 1 y hay que fabricar cinco lotes, sin tiempos de preparación ni esperas:</p>
        <StatementTable
          corner="Lote"
          head={["Unidades", "Minutos por unidad", "Entrega"]}
          rows={[
            { label: "J1", cells: [100, 5, "Día 2; 12:00"] },
            { label: "J2", cells: [20, 25, "Día 2; 8:00"] },
            { label: "J3", cells: [75, "2,5", "Día 2; 14:00"] },
            { label: "J4", cells: [150, 2, "Día 1; 22:00"] },
            { label: "J5", cells: [200, 2, "Día 2; 6:00"] },
          ]}
        />
        <p>¿En qué orden se fabrican si se aplica la regla del ratio crítico en cada arranque?</p>
      </>
    ),
    steps: [
      {
        tex: r`t = 500;\ 500;\ 187{,}5;\ 300;\ 400\ \text{min};\quad d - \text{hoy} = 1680;\ 1440;\ 1800;\ 840;\ 1320\ \text{min}`,
        say: "Pasamos todo a minutos: el tiempo de cada lote y lo que falta hasta su entrega desde las 8:00 del día 1.",
      },
      {
        say: "En cada arranque recalculamos el ratio de los que faltan con el minuto en que vamos, y va el menor.",
        walk: dispatchWalk(RATIO_JOBS, RULES.ratio(RATIO_JOBS), { tmax: 2000, step: 400, due: true }),
      },
    ],
    answer: "J4 – J2 – J5 – J1 – J3",
    answerTex: r`J_4 - J_2 - J_5 - J_1 - J_3`,
  },
  {
    title: "Ratio crítico con lotes contra almacén",
    level: "medio",
    lesson: 3,
    source: "Problemas de repaso; 6",
    kind: RATIO,
    statement: (
      <>
        <p>Una máquina fabrica cuatro productos por lotes para reponer el almacén:</p>
        <StatementTable
          corner="Producto"
          head={["Lote", "Existencias", "Demanda diaria", "Días por lote"]}
          rows={ALMACEN.map((p, i) => ({ label: `J${i + 1}`, cells: [p.lot, p.stock, p.demand, String(p.make).replace(".", ",")] }))}
        />
        <p>Calcula la secuencia de los próximos cuatro arranques con el ratio crítico.</p>
      </>
    ),
    steps: [
      {
        say: "En cada arranque calculamos el ratio crítico de cada producto, fabricamos el menor y actualizamos las existencias.",
        walk: rotWalk(ALMACEN, 4),
      },
    ],
    answer: "J3 – J4 – J1 – J2",
    answerTex: r`J_3 - J_4 - J_1 - J_2`,
  },

  // ── Tiempos de preparación ─────────────────────────────────────────────
  {
    title: "Taller de pintura: orden de los colores",
    level: "medio",
    lesson: 4,
    source: "Problemas de repaso; 7",
    kind: PREP,
    statement: (
      <>
        <p>Un taller de pintura tiene cinco lotes:</p>
        <StatementTable corner="Lote" head={JOBS(5)} rows={[{ label: "Minutos", cells: [140, 60, 145, 160, 86] }]} />
        <p>Entre lote y lote hay que limpiar, y la limpieza (en minutos) depende del lote anterior (fila) y del siguiente (columna):</p>
        <StatementTable
          corner="De \ a"
          head={JOBS(5)}
          rows={[
            { label: "J1", cells: ["–", 0, 4, 5, 8] },
            { label: "J2", cells: [0, "–", 0, 3, 6] },
            { label: "J3", cells: [5, 2, "–", 0, 4] },
            { label: "J4", cells: [7, 8, 9, "–", 10] },
            { label: "J5", cells: [9, 12, 10, 11, "–"] },
          ]}
        />
        <p>a) ¿En qué orden harías los lotes para acabar cuanto antes? Indica el algoritmo. b) Si se empieza a las 8:00, ¿a qué hora se acaba?</p>
      </>
    ),
    steps: [
      {
        part: "a) Kauffman",
        tex: r`C_{\max} = \sum t_i + \sum s \Rightarrow \min \sum s`,
        say: "Las duraciones son fijas: acabar antes es limpiar menos. Aplicamos Kauffman empezando por cada lote.",
      },
      {
        say: "Desde cada lote pasamos al cambio más barato de su fila entre los que quedan. Si hay empate, abrimos una rama por cada uno.",
        walk: PINTURA_K.walk,
      },
      {
        tex: r`\min \sum s = 9 \Rightarrow J_5 - J_1 - J_2 - J_3 - J_4`,
        say: "Empezando por J₅ la limpieza total es 9 minutos: es la menor.",
      },
      {
        part: "b) Hora de fin",
        tex: r`C_{\max} = (140 + 60 + 145 + 160 + 86) + 9 = 591 + 9 = 600\ \text{min} = 10\ \text{h}`,
        say: "Sumamos las duraciones y la limpieza: diez horas desde las 8:00.",
      },
    ],
    answer: "J5 – J1 – J2 – J3 – J4 (Kauffman), limpieza 9 min; acaba a las 18:00",
    answerTex: r`J_5 - J_1 - J_2 - J_3 - J_4;\ C_{\max} = 600\ \text{min} \to 18{:}00`,
  },
  {
    title: "Preparaciones dadas por una fórmula, con cambios imposibles",
    level: "reto",
    lesson: 4,
    source: "Problemas de repaso; 8",
    kind: PREP,
    statement: (
      <>
        <p>Cinco lotes tienen estas duraciones:</p>
        <StatementTable corner="Lote" head={JOBS(5)} rows={[{ label: "t (min)", cells: [8, 4, 16, 8, 2] }]} />
        <p>La preparación para pasar de Ji a Jj es</p>
        <p>s(i; j) = (máx(ti; tj) / mín(ti; tj)) elevado a mín(i; j);</p>
        <p>si s(i; j) &gt; 30, ese cambio no es posible. Los lotes se hacen una sola vez.</p>
        <p>a) ¿En qué orden se hacen para minimizar el makespan? b) ¿Cuánto vale? c) ¿Qué algoritmo has usado? (Si hay empates, prueba todas las ramas.)</p>
      </>
    ),
    steps: [
      {
        say: "Calculamos la matriz de preparaciones. Es simétrica, porque la fórmula no depende del orden de la pareja.",
        walk: FORMULA_S.walk,
      },
      {
        say: "Aplicamos Kauffman desde cada lote, sin usar los cambios imposibles. Si hay empate, probamos todas las ramas.",
        walk: FORMULA_K.walk,
      },
      {
        tex: r`\min \sum s = 11;\quad C_{\max} = (8 + 4 + 16 + 8 + 2) + 11 = 38 + 11 = 49`,
        say: "La mejor rama completa empieza por J₃. El makespan es la suma de duraciones más su preparación.",
      },
    ],
    answer: "J3 – J1 – J4 – J2 – J5; Cmax = 49 min; algoritmo de Kauffman",
    answerTex: r`J_3 - J_1 - J_4 - J_2 - J_5;\ C_{\max} = 49`,
  },

  // ── Flow shop ──────────────────────────────────────────────────────────
  {
    title: "Diez trabajos en tres máquinas con la central dominada",
    level: "medio",
    lesson: 5,
    source: "Problemas de repaso; 9",
    kind: FLOW,
    statement: (
      <>
        <p>Diez trabajos pasan por M1, M2 y M3, en ese orden. El trabajo i = 1, …, 10 tarda:</p>
        <p>en M1, 8 − |i − 5|; en M2, 2 si i es par y 3 si es impar; en M3, |i − 5|.</p>
        <p>Busca la secuencia que minimiza el makespan y calcula su valor.</p>
      </>
    ),
    steps: [
      {
        say: "Calculamos los tiempos de cada trabajo con las fórmulas.",
        walk: formulaTimesWalk(DIEZ, (i, m) =>
          m === 0
            ? { sym: r`t_{i1} = 8 - |i - 5|`, num: r`t = 8 - |${i + 1} - 5| = ${DIEZ[i]![0]}` }
            : m === 1
              ? { sym: r`t_{i2} = 2\ \text{(par)};\ 3\ \text{(impar)}`, num: r`i = ${i + 1}\ \text{${(i + 1) % 2 === 0 ? "par" : "impar"}} \Rightarrow t = ${DIEZ[i]![1]}` }
              : { sym: r`t_{i3} = |i - 5|`, num: r`t = |${i + 1} - 5| = ${DIEZ[i]![2]}` },
        ),
      },
      {
        tex: r`\max t_{i2} = 3 \le \min t_{i1} = 3`,
        say: "M₂ está dominada: su mayor tiempo no supera el menor de M₁. Podemos usar Johnson con dos máquinas ficticias.",
      },
      {
        say: "Construimos las máquinas ficticias sumando la central a cada lado.",
        walk: DIEZ_W.ab,
      },
      {
        say: "Johnson: buscamos el menor tiempo de los que quedan; si está en a, el trabajo va delante, y si está en b, detrás.",
        walk: DIEZ_W.seq,
      },
      {
        say: "Programamos J₁₀ – J₁ – J₉ – J₂ – J₃ – J₇ – J₈ – J₄ – J₅ – J₆ en las tres máquinas reales, operación a operación.",
        walk: flowShopWalk(DIEZ, [9, 0, 8, 1, 2, 6, 7, 3, 4, 5], { tmax: 60, step: 10 }),
      },
    ],
    answer: "J10 – J1 – J9 – J2 – J3 – J7 – J8 – J4 – J5 – J6; Cmax = 58",
    answerTex: r`C_{\max} = 58`,
  },
  {
    title: "Cuatro trabajos en cuatro máquinas: CDS y Palmer",
    level: "medio",
    lesson: 6,
    source: "Problemas de repaso; 10",
    kind: FLOW,
    statement: (
      <>
        <p>Cuatro trabajos recorren las máquinas M1 a M4 en el mismo orden; un 0 indica que no pasan por esa máquina. Tiempos:</p>
        <StatementTable corner="Trabajo" head={["M1", "M2", "M3", "M4"]} rows={CUATRO.map((t, i) => ({ label: `J${i + 1}`, cells: t }))} />
        <p>Halla una buena secuencia con CDS y compárala con la de Palmer.</p>
      </>
    ),
    steps: [
      {
        part: "CDS",
        say: "Con k = 1 las máquinas ficticias son M₁ y M₄. Las escribimos y ordenamos con Johnson.",
        walk: CUATRO_CDS[0]!.walk,
      },
      {
        say: "Con k = 2 sumamos las dos primeras y las dos últimas. Sale la misma secuencia.",
        walk: CUATRO_CDS[1]!.walk,
      },
      {
        say: "Con k = 3 también: CDS propone una única secuencia.",
        walk: CUATRO_CDS[2]!.walk,
      },
      {
        say: "Comprobamos J₂ – J₄ – J₃ – J₁ en el taller real: en una máquina que no usa, el trabajo pasa sin ocuparla.",
        walk: flowShopWalk(CUATRO, CUATRO_CDS[0]!.seq, { tmax: 18, step: 2 }),
      },
      {
        part: "Palmer",
        say: "Con cuatro máquinas los pesos son −3, −1, 1 y 3. Ordenando de mayor a menor índice sale la misma secuencia.",
        walk: CUATRO_PALMER.walk,
      },
    ],
    answer: "J2 – J4 – J3 – J1 con las dos; Cmax = 17",
    answerTex: r`J_2 - J_4 - J_3 - J_1;\ C_{\max} = 17`,
  },

  // ── Job shop ───────────────────────────────────────────────────────────
  {
    title: "Ocho trabajos en un job shop de dos máquinas",
    level: "reto",
    lesson: 7,
    source: "Problemas de repaso; 11",
    kind: JOB,
    statement: (
      <>
        <p>Ocho trabajos usan dos máquinas con estas rutas, tiempos y entregas:</p>
        <StatementTable corner="Trabajo" head={["1.ª operación", "2.ª operación", "d"]} rows={routeRows(OCHO, OCHO_DUE)} />
        <p>Programa el taller para acabar cuanto antes y calcula el makespan, el mayor retraso en valor absoluto, la tardanza máxima y el número de trabajos retrasados.</p>
      </>
    ),
    steps: [
      {
        say: "Es un job shop de dos máquinas: aplicamos Jackson. Primero agrupamos los trabajos por su ruta.",
        walk: OCHO_J.groups,
      },
      {
        say: "Ordenamos cada grupo de dos máquinas con Johnson; en el grupo de M₂ a M₁, M₂ hace de primera máquina.",
        walk: OCHO_J.johnson,
      },
      {
        say: "M₁ hace J¹², luego J¹ y luego J²¹; M₂ hace J²¹, luego J² y luego J¹².",
        walk: OCHO_J.machines,
      },
      {
        say: "Comprobamos con el Gantt: cada operación empieza cuando su máquina y su trabajo están libres.",
        walk: jobShopWalk(OCHO, [OCHO_J.m1, OCHO_J.m2], { tmax: 24, step: 2, due: OCHO_DUE.map((t, job) => ({ job, t })) }),
      },
      {
        say: "Leemos los fines (Cmax = 23) y restamos a cada uno su fecha de entrega.",
        walk: latenessWalk(jobShop(OCHO, [OCHO_J.m1, OCHO_J.m2]).C, OCHO_DUE),
      },
      {
        tex: r`\max |L_i| = 5;\quad T_{\max} = 3;\quad \sum R_i = 3\ (J_1, J_2, J_6)`,
        say: "El mayor retraso en valor absoluto es el adelanto de J₅. Llegan tarde J₁, J₂ y J₆; J₃ llega justo a tiempo.",
      },
    ],
    answer: "Cmax = 23; máx |L| = 5; Tmax = 3; 3 retrasados",
    answerTex: r`C_{\max} = 23;\ \max|L_i| = 5;\ T_{\max} = 3;\ \sum R_i = 3`,
  },
  {
    title: "Jackson con cinco trabajos",
    level: "basico",
    lesson: 7,
    source: "Problemas de repaso; 12",
    kind: JOB,
    statement: (
      <>
        <p>Cinco trabajos usan dos máquinas con estas rutas y tiempos:</p>
        <StatementTable corner="Trabajo" head={["1.ª operación", "2.ª operación"]} rows={routeRows(CINCO)} />
        <p>Da el orden de cada máquina que minimiza el makespan y su valor.</p>
      </>
    ),
    steps: [
      {
        say: "Agrupamos los trabajos por su ruta.",
        walk: CINCO_J.groups,
      },
      {
        say: "Johnson en cada grupo de dos máquinas.",
        walk: CINCO_J.johnson,
      },
      {
        say: "Unimos los grupos en el orden de Jackson.",
        walk: CINCO_J.machines,
      },
      {
        say: "Comprobamos con el Gantt: M₁ trabaja sin parar de 0 a 9.",
        walk: jobShopWalk(CINCO, [CINCO_J.m1, CINCO_J.m2], { tmax: 10, step: 1 }),
      },
    ],
    answer: "M1: J1 – J4 – J5 – J3 – J2; M2: J3 – J2 – J1 – J4; Cmax = 9",
    answerTex: r`C_{\max} = 9`,
  },

  // ── Carga de máquinas ──────────────────────────────────────────────────
  {
    title: "Carga finita con el método de los índices",
    level: "reto",
    lesson: 8,
    source: "Problemas de repaso; 13",
    kind: CARGA,
    statement: (
      <>
        <p>Seis pedidos se pueden hacer en dos máquinas. Para cada uno, las unidades del lote y, en cada máquina, el coste por unidad y de preparación y los minutos por unidad y de preparación:</p>
        <StatementTable
          corner="Pedido"
          head={["Unidades", "M1 €/u", "M1 € prep.", "M1 min/u", "M1 min prep.", "M2 €/u", "M2 € prep.", "M2 min/u", "M2 min prep."]}
          rows={[
            { label: "J1", cells: [50, 10, 60, 10, 6, 13, 70, 13, 7] },
            { label: "J2", cells: [25, 11, 65, 8, 7, 8, 70, 5, 7] },
            { label: "J3", cells: [100, 60, 60, 5, 6, 40, 55, 8, 5] },
            { label: "J4", cells: [75, 13, 60, 11, 6, 25, 65, 14, 6] },
            { label: "J5", cells: [100, 14, 120, 4, 10, 19, 100, 8, 13] },
            { label: "J6", cells: [80, 11, 70, 6, 8, 15, 80, 9, 7] },
          ]}
        />
        <p>
          a) Haz la carga finita con el método de los índices si M1 tiene 2000 minutos y M2, 1500. b) ¿Cuánto más cara es que la asignación de coste mínimo
          sin límite de capacidad?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Método de los índices",
        say: "Coste de cada lote en cada máquina: unidades por coste unitario más preparación.",
        walk: INDICES.cost,
      },
      {
        say: "Lo mismo con los minutos.",
        walk: INDICES.time,
      },
      {
        say: "Dividimos cada coste entre el menor de su pedido.",
        walk: INDICES.index,
      },
      {
        say: "Cada pedido a su índice 1. M₁ se pasa de sus minutos.",
        walk: INDICES.load,
        fig: { from: 3 },
      },
      {
        say: "De M₁ movemos el de menor índice en M₂, que es J₁. Ahora se pasa M₂.",
        walk: INDICES.moves[0]!,
      },
      {
        say: "De M₂ movemos J₂, el de menor índice en M₁, sin devolver J₁. Ya cabe todo.",
        walk: INDICES.moves[1]!,
      },
      {
        part: "b) Sobrecoste",
        tex: r`c = 340 + 1035 + 1520 + 950 + 720 + 4055 = 8620;\quad c_{\min} = 8390`,
        say: "Coste de la carga final y coste de mandar cada pedido a su máquina más barata.",
      },
      {
        tex: r`\tfrac{8620 - 8390}{8390} = 0{,}0274 = 2{,}74\ \%`,
        say: "La carga que cabe es un 2,74 % más cara.",
      },
    ],
    answer: "M1: J2, J4, J5, J6; M2: J1, J3; 8620 €, un 2,74 % más",
    answerTex: r`M_1:\ J_2, J_4, J_5, J_6;\ M_2:\ J_1, J_3;\ +2{,}74\ \%`,
  },
];

/** Los Gantt y la tabla de arranques se construyen dentro de los pasos (`walk`); solo la carga de máquinas lleva dibujo aparte. */
export const SECUENCIACION_FIGURES: (ExerciseFigure | null)[] = [
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  loadFigure({
    label: "Carga de las dos máquinas en cada paso del método de los índices",
    cap: [2000, 1500],
    steps: [
      { name: "Cada pedido a su índice 1", load: [2235, 937] },
      { name: "J1 pasa a M2", load: [1729, 1594] },
      { name: "J2 pasa a M1", load: [1936, 1462] },
    ],
  }),
];
