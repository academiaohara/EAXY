import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { StatementTable } from "../statement-table";
import { chasePlan, levelPlan } from "../../uni-pcp/mps";
import { backlogCells, backlogTable, changeWalk, mpsWalks, type MpsWalkItem } from "../../uni-pcp/mps-walk";

/**
 * Problemas del Tema 4 (MPS y ATP) de Planificación y Control de la Producción. Son problemas de examen de la
 * asignatura con el enunciado redactado de nuevo («Problemas de repaso; N»); los números se han comprobado con
 * `uni-pcp/mps.ts`. Van ordenados por tipo de problema (`kind`). Las tablas (demanda, MPS, inventario, ATP, cartera)
 * se rellenan casilla a casilla dentro de su paso (`walk`, con `uni-pcp/mps-walk.ts`).
 */

const r = String.raw;
const MPS_ATP = "MPS y ATP";
const DOS = "MPS de dos niveles";
const CARTERA = "Cartera de pedidos";
const WEEKS = (n: number) => Array.from({ length: n }, (_, t) => `${t + 1}`);

// Problema 1: DTF 3, lotes de 150.
const P1: MpsWalkItem = {
  id: "A",
  title: "Lotes de 150",
  forecast: [100, 120, 90, 80, 80, 80, 80, 80],
  firm: [89, 134, 85, 90, 120, 100, 5, 0],
  i0: 25,
  lot: { kind: "mult", q: 150 },
  dtf: 3,
};
const P1_W = mpsWalks(P1);

// Problema 2: partes comunes (DTF 2, lotes de 100) y opción del 60 % (lotes de 50).
const P2_C: MpsWalkItem = {
  id: "C",
  title: "Partes comunes; lotes de 100",
  forecast: [200, 200, 0, 200, 200, 0],
  firm: [205, 82, 3, 52, 23, 0],
  i0: 100,
  lot: { kind: "mult", q: 100 },
  dtf: 2,
};
const P2_O: MpsWalkItem = { id: "O", title: "Opción (60 %); lotes de 50", firm: [115, 35, 0, 15, 10, 0], i0: 20, lot: { kind: "mult", q: 50 }, dtf: 2, option: { parent: P2_C, share: 0.6 } };
const P2_CW = mpsWalks(P2_C);
const P2_OW = mpsWalks(P2_O, [P2_CW.done]);

// Problema 3: camas con lote mínimo de 60; patas tipo 2 (50 %, DTF 2, lotes de 30, una semana de fabricación).
const P3_C: MpsWalkItem = { id: "C", title: "Camas; partes comunes; lote mínimo de 60", forecast: [70, 100, 100, 100, 100], firm: [80, 55, 15, 0, 2], i0: 150, lot: { kind: "min", q: 60 } };
const P3_P: MpsWalkItem = {
  id: "P",
  title: "Patas tipo 2; lotes de 30",
  firm: [75, 12, 3, 0, 0],
  i0: 100,
  lot: { kind: "mult", q: 30 },
  dtf: 2,
  lt: 1,
  noAtp: true,
  option: { parent: P3_C, share: 0.5 },
};
const P3_CW = mpsWalks(P3_C);
const P3_PW = mpsWalks(P3_P, [P3_CW.done]);

// Problema 4: nivelar y bajar la cartera a la mitad.
const P4 = { b0: 300, demand: Array(9).fill(205) as number[], days: [22, 20, 23, 18, 22, 21, 21, 23, 20] };
const P4_PLAN = levelPlan(P4.b0, 150, P4.demand, P4.days);
const P4_TABLE = { id: "B", title: "Cartera (horas)", b0: P4.b0, demand: P4.demand, days: P4.days };

// Problema 5: perseguir la demanda.
const P5 = { b0: 100, demand: [100, 90, 100, 110, 100], desired: [90, 80, 70, 60, 60] };
const P5_PLAN = chasePlan(P5.b0, P5.desired, P5.demand);
const P5_TABLE = { id: "B", title: "Cartera (horas)", b0: P5.b0, demand: P5.demand };

export const MPS_EXERCISES: ExerciseSpec[] = [
  // ── MPS y ATP ──────────────────────────────────────────────────────────
  {
    title: "MPS y ATP con barrera de demanda y lotes de 150",
    level: "medio",
    lesson: 3,
    source: "Problemas de repaso; 1",
    kind: MPS_ATP,
    statement: (
      <>
        <p>Un artículo se fabrica en lotes de 150, con un DTF de 3 periodos y un inventario inicial de 25. Datos de los periodos 1 a 8:</p>
        <StatementTable
          corner="Periodo"
          head={WEEKS(8)}
          rows={[
            { label: "Previsión", cells: P1.forecast! },
            { label: "Pedidos en firme", cells: P1.firm },
          ]}
        />
        <p>Calcula el inventario proyectado, el MPS y el ATP.</p>
      </>
    ),
    steps: [
      {
        part: "Demanda",
        say: "Dentro de la barrera solo cuentan los pedidos; fuera, lo mayor de previsión y pedidos.",
        walk: P1_W.demand,
      },
      {
        part: "MPS",
        say: "Semana a semana: si el inventario no llega a la demanda, entra un lote; después, el inventario que queda.",
        walk: P1_W.plan,
      },
      {
        part: "ATP",
        say: "Cada lote menos los pedidos hasta el siguiente lote. Después se corrigen los negativos de atrás adelante.",
        walk: P1_W.atp,
      },
    ],
    answer: "MPS de 150 en los periodos 1; 2; 4; 5; 7 y 8. ATP corregido: 7; 0; 0; 0; 145; 150",
    answerTex: r`ATP:\ 7;\ 0;\ 0;\ 0;\ 145;\ 150`,
  },

  // ── MPS de dos niveles ─────────────────────────────────────────────────
  {
    title: "Partes comunes y una opción del 60 %",
    level: "reto",
    lesson: 4,
    source: "Problemas de repaso; 2",
    kind: DOS,
    statement: (
      <>
        <p>En un entorno de montaje a pedido se usa un MPS de dos niveles. Las partes comunes tienen un DTF de 2 periodos; la opción la llevan el 60 % de los productos.</p>
        <StatementTable
          caption="Partes comunes (lotes de 100; inventario 100)"
          corner="Periodo"
          head={WEEKS(6)}
          rows={[
            { label: "Previsión", cells: P2_C.forecast! },
            { label: "Pedidos en firme", cells: P2_C.firm },
          ]}
        />
        <StatementTable caption="Opción (lotes de 50; inventario 20)" corner="Periodo" head={WEEKS(6)} rows={[{ label: "Pedidos en firme", cells: P2_O.firm }]} />
        <p>Calcula el inventario proyectado, el MPS y el ATP de los dos niveles.</p>
      </>
    ),
    steps: [
      {
        part: "Partes comunes",
        say: "Demanda, MPS e inventario de las partes comunes. En la semana 3 la previsión es 0, pero hay 3 pedidos.",
        walk: P2_CW.planWithDemand,
      },
      {
        say: "ATP de las partes comunes: cada lote menos los pedidos hasta el siguiente.",
        walk: P2_CW.atp,
      },
      {
        part: "Opción",
        say: "La opción se lleva el 60 % de lo que aún no está vendido de las partes comunes. Dentro de la barrera, 0.",
        walk: P2_OW.forecast,
      },
      {
        say: "La demanda de la opción es su previsión más sus propios pedidos. Con ella, su MPS y su inventario.",
        walk: P2_OW.planWithDemand,
      },
      {
        say: "El ATP de la opción solo resta sus propios pedidos.",
        walk: P2_OW.atp,
      },
    ],
    answer: "Comunes: MPS 200; 0; 0; 200; 200; 0 y ATP 10; 148; 177. Opción: MPS 100; 50; 0; 100; 150; 0 y ATP 5; 15; 85; 140",
    answerTex: r`ATP:\ 10;\ 148;\ 177 \quad ATP^{op}:\ 5;\ 15;\ 85;\ 140`,
  },
  {
    title: "Lote mínimo y una opción que tarda una semana",
    level: "reto",
    lesson: 4,
    source: "Problemas de repaso; 3",
    kind: DOS,
    statement: (
      <>
        <p>Una fábrica de camas usa un MPS de dos niveles. Las patas tipo 2 las llevan el 50 % de las camas.</p>
        <StatementTable
          caption="Partes comunes (lote mínimo de 60; inventario 150)"
          corner="Semana"
          head={WEEKS(5)}
          rows={[
            { label: "Previsión", cells: P3_C.forecast! },
            { label: "Pedidos en firme", cells: P3_C.firm },
          ]}
        />
        <StatementTable caption="Patas tipo 2 (lotes de 30; inventario 100; DTF de 2 semanas)" corner="Semana" head={WEEKS(5)} rows={[{ label: "Pedidos en firme", cells: P3_P.firm }]} />
        <p>Lo que se empieza una semana se termina la siguiente.</p>
        <p>Calcula el MPS y el ATP de las partes comunes y el MPS de las patas, con la semana en que se empieza cada lote.</p>
      </>
    ),
    steps: [
      {
        part: "Partes comunes",
        say: "Sin barrera, se usa el máximo de previsión y pedidos en todas las semanas.",
        walk: P3_CW.demand,
      },
      {
        say: "El lote mínimo es 60: a partir de ahí se pide justo lo que falta, y el inventario queda en 0.",
        walk: P3_CW.plan,
      },
      {
        say: "Cada semana tiene MPS, así que cada ATP resta solo sus pedidos.",
        walk: P3_CW.atp,
      },
      {
        part: "Patas tipo 2",
        say: "Las patas se llevan el 50 % de lo que aún no está vendido. En las semanas 1 y 2, dentro de la barrera, es 0.",
        walk: P3_PW.forecast,
      },
      {
        say: "Demanda de las patas, lotes que se terminan, en múltiplos de 30, e inventario.",
        walk: P3_PW.planWithDemand,
      },
      {
        say: "Cada lote se empieza la semana anterior a la que se termina.",
        walk: P3_PW.start,
      },
    ],
    answer: "Comunes: MPS 0; 60; 70; 100; 100 y ATP 70; 5; 55; 100; 98. Patas: se terminan 60; 30; 60 en las semanas 3 a 5 y se empiezan en las 2 a 4",
    answerTex: r`ATP:\ 70;\ 5;\ 55;\ 100;\ 98`,
  },

  // ── Cartera de pedidos ─────────────────────────────────────────────────
  {
    title: "Nivelar y bajar la cartera a la mitad",
    level: "medio",
    lesson: 5,
    source: "Problemas de repaso; 4",
    kind: CARTERA,
    statement: (
      <>
        <p>Una línea que trabaja contra pedido tiene una cartera inicial de 300 h y prevé que entren 205 h cada mes durante 9 meses. Días laborables:</p>
        <StatementTable corner="Mes" head={WEEKS(9)} rows={[{ label: "Días", cells: P4.days }]} />
        <p>Con una política de nivelación se quiere bajar la cartera a la mitad. a) ¿Qué producción mensual se tendrá? b) ¿Cómo evoluciona la cartera?</p>
      </>
    ),
    steps: [
      {
        part: "a) Producción",
        tex: r`\text{total} = \textstyle\sum D + B_0 - B_{\text{fin}} = 9 \cdot 205 + 300 - 150 = 1995 \text{ h}`,
        say: "Hay que hacer todo lo que entra y además bajar la cartera 150 h.",
      },
      {
        tex: r`r = \tfrac{1995}{190} = 10{,}5 \text{ h/día}`,
        say: "Se reparte entre los 190 días laborables.",
      },
      {
        say: "Cada mes produce según sus días.",
        walk: { tables: [backlogTable(P4_TABLE)], cells: backlogCells.level("B", P4_PLAN.rate, P4.days) },
      },
      {
        part: "b) Cartera",
        say: "La cartera baja, salvo en el mes con menos días, y termina en 150.",
        walk: { tables: [backlogTable({ ...P4_TABLE, production: P4_PLAN.production })], cells: backlogCells.backlog("B", P4.b0, P4.demand, P4_PLAN.production) },
      },
    ],
    answer: "10,5 h al día: 231; 210; 241,5; 189; 231; 220,5; 220,5; 241,5; 210 h. Cartera: 274; 269; 232,5; 248,5; 222,5; 207; 191,5; 155; 150 h",
    answerTex: r`r = 10{,}5 \text{ h/día};\ B_9 = 150`,
  },
  {
    title: "Perseguir la demanda y coste de los cambios",
    level: "medio",
    lesson: 5,
    source: "Problemas de repaso; 5",
    kind: CARTERA,
    statement: (
      <>
        <p>Una imprenta trabaja contra pedido, con una cartera inicial de 100 h. Prevé estas horas de trabajo en las próximas 5 semanas:</p>
        <StatementTable corner="Semana" head={WEEKS(5)} rows={[{ label: "Horas", cells: P5.demand }]} />
        <p>Quiere que la cartera baje 10 h cada semana hasta llegar a 60 h, y mantenerla ahí.</p>
        <p>
          Subir el ritmo cuesta 15 € por hora y bajarlo, 10 € por hora. En la semana anterior se hicieron 110 h. Define el plan de caza de la demanda y su
          coste.
        </p>
      </>
    ),
    steps: [
      {
        say: "Diez horas menos cada semana, hasta 60.",
        walk: { tables: [backlogTable({ ...P5_TABLE, withDesired: true })], cells: backlogCells.desired("B", P5.b0, P5.desired, 10, 60) },
      },
      {
        say: "Se produce lo que entra más lo que hay que bajar la cartera.",
        walk: { tables: [backlogTable({ ...P5_TABLE, desired: P5.desired })], cells: backlogCells.chase("B", P5.b0, P5.demand, P5.desired) },
      },
      {
        say: "Cada subida cuesta 15 € por hora y cada bajada, 10 €. La semana anterior se hicieron 110 h.",
        walk: changeWalk({ id: "R", p0: 110, production: P5_PLAN.production, up: 15, down: 10 }),
      },
      {
        tex: r`\text{coste} = 0 + 100 + 150 + 150 + 200 = 600 \text{ €}`,
        say: "Coste total de los cambios de ritmo.",
      },
    ],
    answer: "Producción 110; 100; 110; 120; 100 h, cartera 90; 80; 70; 60; 60 h y coste de 600 €",
    answerTex: r`P:\ 110;\ 100;\ 110;\ 120;\ 100 \quad 600 \text{ €}`,
  },
];

/** Las tablas se rellenan dentro de los pasos (`walk`): no hay dibujo aparte. */
export const MPS_FIGURES: (ExerciseFigure | null)[] = [null, null, null, null, null];
