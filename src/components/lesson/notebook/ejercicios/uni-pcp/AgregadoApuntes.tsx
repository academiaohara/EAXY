import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { loadChartsFigure } from "./capacidad-figuras";
import { StatementTable } from "../statement-table";
import { rrpWalks, shiftWalks, whatIfWalks } from "../../uni-pcp/agregado-walk";

/**
 * Problemas del Tema 3 (Planificación agregada) de Planificación y Control de la Producción. Son problemas de examen
 * de la asignatura con el enunciado redactado de nuevo («Problemas de repaso; N»); los números se han comprobado con
 * `uni-pcp/agregado.ts`. Van ordenados por tipo de problema (`kind`). Las tablas del plan se rellenan casilla a casilla
 * dentro de su paso (`walk`, con `uni-pcp/agregado-walk.ts`).
 */

const r = String.raw;
const TABULAR = "Método tabular";
const NIVELAR = "Nivelar y perseguir";
const RECURSOS = "Lista de recursos";
const MODELO = "Modelo lineal del plan";

const MONTHS = (n: number) => Array.from({ length: n }, (_, t) => `${t + 1}`);

// Problema 1: precocinados (se almacenan) y repostería (se subcontrata), 5 obreros.
const P1_DATA = {
  days: [22, 20, 19, 22, 22, 20],
  needB: [50000, 43000, 60000, 42000, 40000, 34000],
  needA: [29515, 29754, 28369, 28552, 26919, 28565],
  workers: 5,
  rateA: 500,
  rateB: 1000,
  maxStock: 10000,
  maxSub: 15000,
  cost: { stock: 0.6, sub: 0.1, short: 0.2 },
};
const P1 = whatIfWalks(P1_DATA);

// Problema 2: taller que nivela 9 semanas y persigue las 4 siguientes.
const SHIFTS = [8, 10, 10, 10, 10, 8, 10, 10, 10, 10, 10, 10, 8];
const TALLER = shiftWalks({
  b0: 70,
  bLevel: 20,
  levelReceived: Array(9).fill(90),
  chaseReceived: [139, 129, 139, 111],
  desired: [19, 18, 17, 16],
  shifts: SHIFTS,
  perMechanic: 2,
  turns: 2,
});

// Problema 3: lista de recursos con dos líneas y tres recursos (la familia 6 de la línea 1 se subcontrata: consumo 0).
const LINES = [
  {
    name: "Línea 1",
    qty: 2500,
    families: [
      { mix: 0.2, use: [0.1, 0.1, 0] },
      { mix: 0.2, use: [0.5, 0, 0] },
      { mix: 0.2, use: [0.5, 0.2, 0.2] },
      { mix: 0.1, use: [1, 0, 1] },
      { mix: 0.1, use: [0.2, 0.1, 0] },
      { mix: 0.2, use: [0, 0, 0] },
    ],
  },
  {
    name: "Línea 2",
    qty: 1250,
    families: [
      { mix: 0.3, use: [1, 0, 1] },
      { mix: 0.4, use: [1.5, 1.25, 0] },
      { mix: 0.3, use: [1, 0, 0] },
    ],
  },
];
const RECURSOS_W = rrpWalks(LINES, [2000, 1000, 200], ["Mano de obra", "M1", "M2"]);
const P2 = RECURSOS_W.res;
const pct = (v: number) => `${String(v * 100).replace(".", ",")} %`;

export const AGREGADO_EXERCISES: ExerciseSpec[] = [
  // ── Método tabular ─────────────────────────────────────────────────────
  {
    title: "Plan tabular con stock y subcontratación limitados",
    level: "reto",
    lesson: 5,
    source: "Problemas de repaso; 1",
    kind: TABULAR,
    statement: (
      <>
        <p>
          Una empresa fabrica precocinados y repostería con una plantilla fija de 5 obreros. Un obrero hace 500 precocinados al día o 1000 piezas de
          repostería (o la parte proporcional de cada cosa).
        </p>
        <StatementTable
          corner="Mes"
          head={MONTHS(6)}
          rows={[
            { label: "Días laborables", cells: P1_DATA.days },
            { label: "Repostería", cells: P1_DATA.needB },
            { label: "Precocinados", cells: P1_DATA.needA },
          ]}
        />
        <p>
          Regla: si falta capacidad, se subcontrata repostería hasta 15 000 piezas al mes (0,1 € más por pieza) y el resto queda sin servir (0,2 € por
          pieza). Si sobra, se fabrican precocinados para stock hasta 10 000 al mes (0,6 € por unidad y mes) y el resto del tiempo se dedica a
          mantenimiento.
        </p>
        <p>a) Calcula el coste de esta regla, redondeando a dos decimales. b) Da el plan agregado: lo que se fabrica y se subcontrata cada mes.</p>
      </>
    ),
    steps: [
      {
        part: "a) Coste",
        tex: r`W_t = \tfrac{R_t}{1000 \cdot d_t} + \tfrac{\text{Pre}_t - S_{t-1}}{500 \cdot d_t}`,
        say: "Obreros que pide cada mes; a los precocinados se les resta el stock fabricado el mes anterior.",
      },
      {
        say: "Mes a mes: los obreros que pide el mes y, según sobren o falten, el stock de precocinados o la repostería que falta, la subcontratada y la que queda sin servir.",
        walk: P1.rule,
      },
      {
        tex: r`0{,}6 \cdot 25\,940 + 0{,}1 \cdot 16\,600 + 0{,}2 \cdot 6660 = 15\,564 + 1660 + 1332 = 18\,556 \text{ €}`,
        say: "Coste de stock, de subcontratar y de lo no servido.",
      },
      {
        part: "b) Plan",
        say: "La repostería que hace la plantilla es la necesidad menos lo que falta; los precocinados, lo necesario más lo que va a stock.",
        walk: P1.plan,
      },
    ],
    answer: "18 556 €. Repostería propia 50 000; 41 400; 38 340; 42 000; 40 000; 34 000, subcontratada 1600 en febrero y 15 000 en marzo. Precocinados 29 955; 29 314; 28 369; 34 052; 31 419; 28 565",
    answerTex: r`\text{coste} = 18\,556 \text{ €}`,
  },

  // ── Nivelar y perseguir ────────────────────────────────────────────────
  {
    title: "Taller que nivela dos meses y persigue el tercero",
    level: "reto",
    lesson: 3,
    source: "Problemas de repaso; 2",
    kind: NIVELAR,
    statement: (
      <>
        <p>
          Un taller prepara coches de renting para venderlos de segunda mano. Cada mecánico prepara 2 coches por turno de 8 h y se trabaja a dos turnos.
          Hay 70 coches pendientes al empezar. Por las fiestas, los turnos de cada semana y los coches que llegan son:
        </p>
        <StatementTable
          corner="Semana"
          head={MONTHS(13)}
          rows={[
            { label: "Turnos", cells: SHIFTS },
            { label: "Llegan", cells: [...Array(9).fill(90), 139, 129, 139, 111] },
          ]}
        />
        <p>
          En las semanas 1 a 9 se nivela, para terminar con 20 pendientes. En las semanas 10 a 13 se persigue la demanda con mecánicos de una ETT, bajando
          los pendientes uno por semana hasta 16.
        </p>
        <p>
          a) Plan nivelado: coches por turno, mecánicos, coches preparados y pendientes cada semana. b) Plan de las semanas 10 a 13. c) Coste de los
          mecánicos que superan la plantilla anterior, si cada uno cuesta 1000 € por semana.
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Nivelar",
        tex: r`\text{total} = \textstyle\sum \text{llegan} + B_0 - B_9 = 9 \cdot 90 + 70 - 20 = ${TALLER.level.total}`,
        say: "Todo lo que llega, más lo pendiente, menos lo que se acepta dejar al final.",
      },
      {
        tex: r`\tfrac{${TALLER.level.total}}{${TALLER.level.totalShifts} \text{ turnos}} = ${TALLER.level.perShift} \text{ coches por turno} \Rightarrow \tfrac{10}{2} = 5 \text{ mecánicos por turno}`,
        say: "Cada mecánico hace 2 coches por turno; con dos turnos, 10 mecánicos.",
      },
      {
        say: "Las semanas con fiesta producen menos.",
        walk: TALLER.production,
      },
      {
        say: "Los pendientes bajan, salvo en las semanas con fiesta, y llegan a 20.",
        walk: TALLER.backlog,
      },
      {
        part: "b) Perseguir",
        say: "Cada semana, un pendiente menos; se prepara lo justo para dejarlo así.",
        walk: TALLER.chaseProduction,
      },
      {
        say: "Coches por turno; a 2 por mecánico y dos turnos, salen tantos mecánicos como coches por turno.",
        walk: TALLER.mechanics,
      },
      {
        part: "c) Coste",
        tex: r`(4 + 3 + 4 + 4) \cdot 1000 = 15\,000 \text{ €}`,
        say: "Mecánicos por encima de los 10 de la plantilla nivelada.",
      },
    ],
    answer: "10 coches por turno y 10 mecánicos; pendientes 80; 70; 60; 50; 40; 50; 40; 30; 20. Semanas 10 a 13: 140; 130; 140; 112 coches con 14; 13; 14; 14 mecánicos y 15 000 €",
    answerTex: r`10 \text{ coches/turno};\ 15\,000 \text{ €}`,
  },

  // ── Lista de recursos ──────────────────────────────────────────────────
  {
    title: "Viabilidad de un plan con tres recursos",
    level: "medio",
    lesson: 6,
    source: "Problemas de repaso; 3",
    kind: RECURSOS,
    statement: (
      <>
        <p>El plan agregado del próximo mes pide 2500 unidades de la línea 1 y 1250 de la línea 2. Consumos en horas por unidad y mix de cada familia:</p>
        <StatementTable
          corner="Familia"
          head={["Mix", "Mano de obra", "M1", "M2"]}
          rows={LINES.flatMap((l) =>
            l.families.map((f, k) => ({
              label: `${l.name}; ${k + 1}`,
              cells: [pct(f.mix), ...(l.name === "Línea 1" && k === 5 ? ["Se subcontrata", "", ""] : f.use.map((u) => String(u).replace(".", ",")))],
            })),
          )}
        />
        <p>Disponibles: 2000 h de mano de obra, 1000 h de M1 y 200 h de M2 (está parada por reparación parte del mes). ¿Es viable el plan?</p>
      </>
    ),
    steps: [
      {
        tex: r`u_k = \textstyle\sum_i \text{mix}_i \cdot h_{ik}`,
        say: "Consumo de la unidad media de cada línea; la familia subcontratada cuenta con consumo 0.",
      },
      {
        say: "Mano de obra, M1 y M2 por unidad media de la línea 1.",
        walk: RECURSOS_W.line(0),
      },
      {
        say: "Lo mismo con el mix de la línea 2.",
        walk: RECURSOS_W.line(1),
      },
      {
        say: "Carga de cada línea y total de mano de obra, M1 y M2.",
        walk: RECURSOS_W.load,
        fig: { from: 0 },
      },
      {
        say: "La mano de obra se pasa un 17,5 %, M1 cabe y M2 necesita más del triple de lo que hay.",
        walk: RECURSOS_W.ratio,
      },
      {
        tex: r`\text{M2}:\ 350 > 200 \text{ y } 375 > 200`,
        say: "Ni quitando una línea entera cabría en M2: el plan no es viable sin resolver esa máquina.",
      },
    ],
    answer: "Carga 2350 h de mano de obra, 800 h de M1 y 725 h de M2. La mano de obra (17,5 % de más) se puede cubrir con horas extra; M1 cabe; M2 no: hay que cambiar el plan o conseguir capacidad de M2",
    answerTex: r`2350;\ 800;\ 725 \text{ h}`,
  },

  // ── Modelo lineal ──────────────────────────────────────────────────────
  {
    title: "Modelo del plan con plantilla, horas extra y subcontratación",
    level: "reto",
    lesson: 7,
    source: "Problemas de repaso; 4",
    kind: MODELO,
    statement: (
      <>
        <p>
          Una empresa fabrica dos líneas, A y B, durante 6 meses, con demandas previstas DA y DB. Empieza con 150 unidades de A y 100 de B, y quiere
          terminar con 50 de cada una. Tiene 7 obreros fijos y 3 eventuales; puede contratar o despedir eventuales, pero nunca bajar de 7.
        </p>
        <p>
          Cada obrero trabaja 8 h al día y 20 días al mes, cobra 16 € la hora (un 50 % más en horas extra, que no pueden pasar del 30 % de las normales) y
          cada mes se asigna a una línea, donde hace 3 unidades de A o 2 de B por hora.
        </p>
        <p>
          Costes: contratar 200 €; despedir 300 €; mantener una unidad un mes 2 € (A) y 3 € (B); subcontratar una unidad 15 € (A) y 25 € (B); materiales
          10 € (A) y 15 € (B).
        </p>
        <p>
          a) Plantea el modelo lineal. b) ¿Qué variables son de decisión y cuáles intermedias? c) ¿Qué estrategia sigue el modelo? Usa W, H, F, WA, WB,
          OA, OB, PA, PB, CA, CB, IA e IB con el subíndice del mes.
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Objetivo",
        tex: r`\min \textstyle\sum_t (2560 W_t + 24 (OA_t + OB_t) + 200 H_t + 300 F_t)`,
        say: "Salario de 160 h al mes a 16 €, horas extra a 24 €, contratar y despedir…",
      },
      {
        tex: r`+ \textstyle\sum_t (2 IA_t + 3 IB_t + 15 CA_t + 25 CB_t + 10 PA_t + 15 PB_t)`,
        say: "…y el stock, lo subcontratado y los materiales de lo fabricado.",
      },
      {
        part: "Restricciones",
        tex: r`W_0 = 10;\ W_t = W_{t-1} + H_t - F_t;\ W_t \ge 7;\ W_t = WA_t + WB_t`,
        say: "Plantilla: balance, mínimo de fijos y reparto entre las dos líneas.",
      },
      {
        tex: r`IA_t = IA_{t-1} + PA_t + CA_t - DA_t;\ IA_0 = 150;\ IA_6 = 50`,
        say: "Inventario de A; el de B igual, con 100 al principio y 50 al final.",
      },
      {
        tex: r`OA_t \le 0{,}3 \cdot 160 \cdot WA_t = 48\, WA_t;\ OB_t \le 48\, WB_t`,
        say: "Horas extra con su tope en cada línea.",
      },
      {
        tex: r`PA_t = 3 (160\, WA_t + OA_t);\ PB_t = 2 (160\, WB_t + OB_t)`,
        say: "Lo que se fabrica con las horas normales y las extra; todas las variables, mayores o iguales que 0.",
      },
      {
        part: "b) Variables",
        tex: r`\text{intermedias}:\ W_t,\ IA_t,\ IB_t,\ PA_t,\ PB_t`,
        say: "Salen de una igualdad. Son de decisión H, F, WA, WB, OA, OB, CA y CB.",
      },
      {
        part: "c) Estrategia",
        tex: r`H_t,\ F_t \text{ según la demanda} \Rightarrow \text{perseguir}`,
        say: "La plantilla sube y baja mes a mes con lo que se necesita: es caza de la demanda.",
      },
    ],
    answer: "Mínimo de salarios, extra, contratar, despedir, stock, subcontratar y materiales con balances de plantilla e inventario, tope de extra y producción por horas. Intermedias W, IA, IB, PA y PB; estrategia de caza de la demanda",
    answerTex: r`W_t = W_{t-1} + H_t - F_t`,
  },
];

/** Las tablas se rellenan dentro de los pasos (`walk`); la lista de recursos conserva su gráfico de carga. */
export const AGREGADO_FIGURES: (ExerciseFigure | null)[] = [
  null,
  null,
  loadChartsFigure({
    label: "Carga de cada recurso como porcentaje de lo disponible",
    max: 380,
    charts: [{ title: "Carga / disponible (%)", loads: P2.total.map((v, k) => (v / [2000, 1000, 200][k]!) * 100), cap: 100, labels: ["Mano de obra", "M1", "M2"] }],
  }),
  null,
];
