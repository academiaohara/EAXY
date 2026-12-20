import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { gross, mrpItem, type MrpRow } from "../../uni-pcp/mrp";
import { mrpDoneTable, mrpWalk, type MrpWalkItem } from "../../uni-pcp/mrp-walk";
import { StatementTable } from "../statement-table";

/**
 * Problemas del Tema 6 (MRP) de Planificación y Control de la Producción. Son problemas de examen de la asignatura con
 * el enunciado redactado de nuevo («Problemas de repaso; N»); las tablas se han comprobado con `uni-pcp/mrp.ts`. Van
 * ordenados por tipo de problema (`kind`). Las tablas MRP se rellenan casilla a casilla dentro de su paso (`walk`), con la regla en
 * símbolos y después con los datos de cada casilla.
 */

const r = String.raw;
const LOTES = "Tabla MRP y tipos de lote";
const NIVELES = "MRP en varios niveles";

// Franja con los lanzamientos de un padre, encima de la tabla del hijo: de ella salen sus brutas.
const launches = (item: MrpWalkItem, row: MrpRow) => mrpDoneTable({ ...item, title: `Lanzamientos de ${item.id}` }, row, ["LP"]);

// Problema 1: A por partes-período; B con 3 por cada A.
const P1_A = { nb: [15, 0, 15, 25, 5], pp: [1, 2], ex0: 19 };
const P1_A_ITEM: MrpWalkItem = { id: "A", title: "A; partes-período", input: { ...P1_A, ss: 5, lt: 2, rule: { kind: "PP", epp: 24 } } };
const P1_A_ROW = mrpItem(P1_A_ITEM.input);
const P1_A_WALK = mrpWalk(P1_A_ITEM);
const P1_B_WALK = mrpWalk(
  {
    id: "B",
    title: "B; 3 por cada A",
    input: { nb: gross([{ lp: P1_A_ROW.lp, qty: 3 }], 5, [0, 5]), pp: [4, 90], ex0: 40, ss: 5, lt: 2, rule: { kind: "L4L" } },
    explosion: { parents: [{ id: "A", lp: P1_A_ROW.lp, qty: 3 }], ext: [0, 5] },
    why: { "RP|1": "Es la única neta del horizonte: con POQ, o con cualquier lote, se reciben justo 5." },
  },
  [launches(P1_A_ITEM, P1_A_ROW)],
);

// Problemas 2 y 3: A = 2C + D + E; B = ½C + E; todo lote a lote con TS 1.
const P2_A_ITEM: MrpWalkItem = { id: "A", title: "A", input: { nb: [0, 0, 0, 35, 0], ex0: 20, ss: 10, lt: 1, rule: { kind: "L4L" } } };
const P2_B_ITEM: MrpWalkItem = { id: "B", title: "B", input: { nb: [20, 0, 25, 0, 26], pp: [10], ex0: 55, ss: 0, lt: 1, rule: { kind: "L4L" } } };
const P2_A = mrpItem(P2_A_ITEM.input);
const P2_B = mrpItem(P2_B_ITEM.input);
const P2_C_WALK = mrpWalk(
  {
    id: "C",
    title: "C; 2 por cada A y media por cada B",
    input: { nb: gross([{ lp: P2_A.lp, qty: 2 }, { lp: P2_B.lp, qty: 0.5 }], 5, [0, 35]), ex0: 44, ss: 10, lt: 1, rule: { kind: "L4L" } },
    explosion: { parents: [{ id: "A", lp: P2_A.lp, qty: 2 }, { id: "B", lp: P2_B.lp, qty: 0.5 }], ext: [0, 35] },
  },
  [launches(P2_A_ITEM, P2_A), launches(P2_B_ITEM, P2_B)],
);
const P2_D_WALK = mrpWalk(
  {
    id: "D",
    title: "D; 1 por cada A",
    input: { nb: gross([{ lp: P2_A.lp, qty: 1 }], 5), ex0: 20, ss: 10, lt: 1, rule: { kind: "L4L" } },
    explosion: { parents: [{ id: "A", lp: P2_A.lp, qty: 1 }] },
  },
  [launches(P2_A_ITEM, P2_A)],
);
const P2_E_WALK = mrpWalk(
  {
    id: "E",
    title: "E; 1 por cada A y 1 por cada B",
    input: { nb: gross([{ lp: P2_A.lp, qty: 1 }, { lp: P2_B.lp, qty: 1 }], 5), ex0: 10, ss: 10, lt: 1, rule: { kind: "L4L" } },
    explosion: { parents: [{ id: "A", lp: P2_A.lp, qty: 1 }, { id: "B", lp: P2_B.lp, qty: 1 }] },
  },
  [launches(P2_A_ITEM, P2_A), launches(P2_B_ITEM, P2_B)],
);

// Problema 4: A = 2B + C; C = 3B.
const P4_A_ITEM: MrpWalkItem = { id: "A", title: "A; mínimo de 7", input: { nb: [10, 5, 10, 0, 9], pp: [5], ex0: 15, ss: 10, lt: 1, rule: { kind: "L4L", min: 7 } } };
const P4_A = mrpItem(P4_A_ITEM.input);
const P4_C_ITEM: MrpWalkItem = {
  id: "C",
  title: "C; POQ de 3 semanas",
  input: { nb: gross([{ lp: P4_A.lp, qty: 1 }], 5), pp: [17], ex0: 0, ss: 10, lt: 1, rule: { kind: "POQ", periods: 3 } },
  explosion: { parents: [{ id: "A", lp: P4_A.lp, qty: 1 }] },
};
const P4_C = mrpItem(P4_C_ITEM.input);
const P4_B_WALK = mrpWalk(
  {
    id: "B",
    title: "B; pares",
    input: { nb: gross([{ lp: P4_A.lp, qty: 2 }, { lp: P4_C.lp, qty: 3 }], 5, [0, 20]), pp: [70, 40], ex0: 10, ss: 10, lt: 2, rule: { kind: "L4L", mult: 2 } },
    explosion: { parents: [{ id: "A", lp: P4_A.lp, qty: 2 }, { id: "C", lp: P4_C.lp, qty: 3 }], ext: [0, 20] },
  },
  [launches(P4_A_ITEM, P4_A), launches(P4_C_ITEM, P4_C)],
);

// Problema 5: A y B llevan 1 Z cada uno; 8 semanas.
const P5_A_ITEM: MrpWalkItem = {
  id: "A",
  title: "A; POQ de 3 semanas",
  input: { nb: [200, 200, 220, 200, 250, 240, 220, 230], pp: [0, 620], ex0: 500, ss: 0, lt: 1, rule: { kind: "POQ", periods: 3 } },
};
const P5_B_ITEM: MrpWalkItem = {
  id: "B",
  title: "B; mínimo de 350",
  input: { nb: [100, 150, 120, 150, 120, 90, 100, 120], ex0: 400, ss: 20, lt: 2, rule: { kind: "L4L", min: 350 } },
};
const P5_A = mrpItem(P5_A_ITEM.input);
const P5_B = mrpItem(P5_B_ITEM.input);
const P5_Z_WALK = mrpWalk(
  {
    id: "Z",
    title: "Z; partes-período con mínimo de 150",
    input: { nb: gross([{ lp: P5_A.lp, qty: 1 }, { lp: P5_B.lp, qty: 1 }], 8, Array(8).fill(100)), ex0: 900, ss: 50, lt: 1, rule: { kind: "PP", epp: 400, min: 150 } },
    explosion: { parents: [{ id: "A", lp: P5_A.lp, qty: 1 }, { id: "B", lp: P5_B.lp, qty: 1 }], ext: Array(8).fill(100) },
  },
  [launches(P5_A_ITEM, P5_A), launches(P5_B_ITEM, P5_B)],
);

export const MRP_EXERCISES: ExerciseSpec[] = [
  // ── Tabla MRP y tipos de lote ──────────────────────────────────────────
  {
    title: "Partes-período y un pedido atrasado",
    level: "medio",
    lesson: 3,
    source: "Problemas de repaso; 1",
    kind: LOTES,
    statement: (
      <>
        <p>Cada A lleva 3 B. Se planifican 5 semanas.</p>
        <StatementTable
          caption="Ficha de cada artículo"
          corner="Artículo"
          head={["SS", "TS", "EX₀", "Lote"]}
          rows={[
            { label: "A", cells: [5, 2, 19, "Partes-período; cL = 24 €; ch = 1 €"] },
            { label: "B", cells: [5, 2, 40, "POQ; cL = 17 €; ch = 0,5 €"] },
          ]}
        />
        <StatementTable
          caption="Datos por semana"
          corner="Semana"
          head={[1, 2, 3, 4, 5]}
          rows={[
            { label: "MPS de A", cells: P1_A.nb },
            { label: "Pendientes de A", cells: [1, 2, "", "", ""] },
            { label: "Pendientes de B", cells: [4, 90, "", "", ""] },
            { label: "Demanda externa de B", cells: ["", 5, "", "", ""] },
          ]}
        />
        <p>a) Calcula el MRP de A y de B. b) ¿Cuánto ahorra en A la regla partes-período frente a lote a lote?</p>
      </>
    ),
    steps: [
      {
        part: "a) MRP de A",
        say: "Rellenamos la tabla de A semana a semana; el lote de partes-período junta netas mientras guardar cueste menos que pedir.",
        walk: P1_A_WALK,
      },
      {
        part: "a) MRP de B",
        say: "Las brutas de B salen de los lanzamientos de A por 3, más la demanda externa.",
        walk: P1_B_WALK,
      },
      {
        part: "b) Ahorro",
        tex: r`\Delta = c_L - c_h \cdot 5 \cdot 1 = 24 - 5 = 19 \text{ €}`,
        say: "Partes-período se ahorra un lanzamiento y guarda 5 unidades una semana más.",
      },
    ],
    answer: "A lanza 13 (semana 1) y 30 (semana 2); B tiene 5 unidades atrasadas; partes-período ahorra 19 €",
    answerTex: r`LP_A:\ 13;\ 30 \quad B:\ 5 \text{ atrasadas} \quad \Delta = 19 \text{ €}`,
  },

  // ── MRP en varios niveles ──────────────────────────────────────────────
  {
    title: "MRP de dos productos con componentes comunes",
    level: "medio",
    lesson: 4,
    source: "Problemas de repaso; 2",
    kind: NIVELES,
    statement: (
      <>
        <p>A lleva 2 C, 1 D y 1 E. B lleva media C y 1 E. Se planifican 5 semanas.</p>
        <StatementTable
          caption="Ficha de cada artículo"
          corner="Artículo"
          head={["SS", "TS", "EX₀", "Lote"]}
          rows={[
            { label: "A", cells: [10, 1, 20, "Lote a lote"] },
            { label: "B", cells: [0, 1, 55, "Lote a lote"] },
            { label: "C", cells: [10, 1, 44, "Lote a lote"] },
            { label: "D", cells: [10, 1, 20, "Lote a lote"] },
            { label: "E", cells: [10, 1, 10, "Lote a lote"] },
          ]}
        />
        <StatementTable
          caption="Datos por semana"
          corner="Semana"
          head={[1, 2, 3, 4, 5]}
          rows={[
            { label: "MPS de A", cells: ["", "", "", 35, ""] },
            { label: "MPS de B", cells: [20, 0, 25, 0, 26] },
            { label: "Pendientes de B", cells: [10, "", "", "", ""] },
            { label: "Demanda externa de C", cells: ["", 35, "", "", ""] },
          ]}
        />
        <p>Calcula los lanzamientos de todos los artículos.</p>
      </>
    ),
    steps: [
      { part: "Nivel 0", say: "Empezamos por los productos finales. A tiene 20 y necesita entregar 35 y guardar 10.", walk: mrpWalk(P2_A_ITEM) },
      { say: "B aguanta con su stock y el pendiente hasta que se le acaba.", walk: mrpWalk(P2_B_ITEM) },
      { part: "Nivel 1", say: "C recibe 2 por cada A y media por cada B que se lanzan, más su demanda externa.", walk: P2_C_WALK },
      { say: "D solo cuelga de A.", walk: P2_D_WALK },
      { say: "E lleva una por cada A y por cada B; empieza justo en su stock de seguridad.", walk: P2_E_WALK },
    ],
    answer: "A: 25 (semana 3). B: 6 (semana 4). C: 1; 50; 3 (semanas 1 a 3). D: 15 (semana 2). E: 25 y 6 (semanas 2 y 3)",
    answerTex: r`LP_C:\ 1;\ 50;\ 3 \quad LP_E:\ 25;\ 6`,
  },
  {
    title: "Comparar lote a lote, POQ y partes-período",
    level: "reto",
    lesson: 4,
    source: "Problemas de repaso; 3",
    kind: NIVELES,
    statement: (
      <>
        <p>Sigue con el problema «MRP de dos productos con componentes comunes». Con lote a lote, las necesidades netas de C y de E son:</p>
        <StatementTable
          corner="Semana"
          head={[1, 2, 3, 4, 5]}
          rows={[
            { label: "Netas de C", cells: ["", 1, 50, 3, ""] },
            { label: "Netas de E", cells: ["", "", 25, 6, ""] },
          ]}
        />
        <p>Lanzar cuesta 27 € y guardar, 1 € por unidad y semana.</p>
        <p>Calcula el coste de C y E con lote a lote, POQ (redondeando hacia arriba) y partes-período. ¿Qué regla conviene?</p>
      </>
    ),
    steps: [
      {
        part: "Lote a lote",
        tex: r`3 \cdot 27 + 2 \cdot 27 = 81 + 54 = 135 \text{ €}`,
        say: "Cinco lanzamientos y nada adelantado; el stock de seguridad es común a todas las reglas y no se cuenta.",
      },
      {
        part: "POQ",
        tex: r`\text{POQ}_C = \sqrt{\tfrac{2 \cdot 27}{10{,}8 \cdot 1}} = 2{,}24 \to 3:\ 27 + 50 \cdot 1 + 3 \cdot 2 = 83`,
        say: "δ = 54/5; un solo lote de 54 en la semana 2, que guarda 50 una semana y 3 dos semanas.",
      },
      {
        tex: r`\text{POQ}_E = \sqrt{\tfrac{54}{6{,}2}} = 2{,}95 \to 3:\ 27 + 6 = 33;\quad 83 + 33 = 116 \text{ €}`,
        say: "E junta 31 en la semana 3 y guarda 6 una semana.",
      },
      {
        part: "Partes-período",
        tex: r`EPP = 27:\ pp(2) = 1 \cdot 50 = 50 > 27;\ \text{luego } 1 \cdot 3 = 3 \le 27`,
        say: "C pide 1 en la semana 2 y 53 en la 3: 2 · 27 + 3 = 57.",
      },
      {
        tex: r`E:\ pp(2) = 6 \le 27 \Rightarrow 33;\quad 57 + 33 = 90 \text{ €}`,
        say: "E coincide con el POQ.",
      },
    ],
    answer: "Lote a lote 135 €; POQ 116 €; partes-período 90 €: conviene partes-período",
    answerTex: r`135 > 116 > 90 \text{ €}`,
  },
  {
    title: "Un componente en dos niveles y lotes con restricciones",
    level: "reto",
    lesson: 4,
    source: "Problemas de repaso; 4",
    kind: NIVELES,
    statement: (
      <>
        <p>A lleva 2 B y 1 C; cada C lleva 3 B. Se planifican 5 semanas.</p>
        <StatementTable
          caption="Ficha de cada artículo"
          corner="Artículo"
          head={["SS", "TS", "EX₀", "Lote"]}
          rows={[
            { label: "A", cells: [10, 1, 15, "Lote a lote; mínimo de 7"] },
            { label: "C", cells: [10, 1, 0, "POQ; cL = 34 €; ch = 2 €; al entero más cercano"] },
            { label: "B", cells: [10, 2, 10, "Lote a lote; en números pares"] },
          ]}
        />
        <StatementTable
          caption="Datos por semana"
          corner="Semana"
          head={[1, 2, 3, 4, 5]}
          rows={[
            { label: "MPS de A", cells: [10, 5, 10, 0, 9] },
            { label: "Pendientes de A", cells: [5, "", "", "", ""] },
            { label: "Pendientes de C", cells: [17, "", "", "", ""] },
            { label: "Pendientes de B", cells: [70, 40, "", "", ""] },
            { label: "Demanda externa de B", cells: ["", 20, "", "", ""] },
          ]}
        />
        <p>Calcula los lanzamientos de A, C y B.</p>
      </>
    ),
    steps: [
      {
        tex: r`\text{niveles}:\ A\ 0;\ C\ 1;\ B\ 2`,
        say: "B cuelga de A y de C: se calcula al final, en su nivel más bajo.",
      },
      { say: "A, lote a lote con mínimo de 7: la primera neta sube al mínimo y sobran 2.", walk: mrpWalk(P4_A_ITEM) },
      {
        tex: r`NN_C:\ 8 \text{ (sem. 2)};\ 9 \text{ (sem. 4)};\ \delta = \tfrac{17}{5};\ \text{POQ} = \sqrt{\tfrac{2 \cdot 34}{3{,}4 \cdot 2}} = 3{,}16 \to 3`,
        say: "Las brutas de C son los lanzamientos de A; con lote a lote sus netas suman 17 en 5 semanas.",
      },
      { say: "C pide con POQ de 3 semanas: un lote cubre de la semana 2 a la 4.", walk: mrpWalk(P4_C_ITEM, [launches(P4_A_ITEM, P4_A)]) },
      { say: "B recibe 2 por cada A, 3 por cada C y su demanda externa; la neta sube a número par.", walk: P4_B_WALK },
    ],
    answer: "A: 7; 8; 9 (semanas 1; 2; 4). C: 17 (semana 1). B: 10 (semana 2)",
    answerTex: r`LP_C = 17;\quad LP_{B,2} = 10`,
  },
  {
    title: "Ocho semanas con POQ, lote mínimo y partes-período",
    level: "reto",
    lesson: 4,
    source: "Problemas de repaso; 5",
    kind: NIVELES,
    statement: (
      <>
        <p>A y B llevan 1 Z cada uno. Se planifican 8 semanas.</p>
        <StatementTable
          caption="Ficha de cada artículo"
          corner="Artículo"
          head={["SS", "TS", "EX₀", "Lote"]}
          rows={[
            { label: "A", cells: [0, 1, 500, "POQ; cL = 720 €; ch = 2 €"] },
            { label: "B", cells: [20, 2, 400, "Lote a lote; mínimo de 350"] },
            { label: "Z", cells: [50, 1, 900, "Partes-período; cL = 400 €; ch = 1 €; mínimo de 150"] },
          ]}
        />
        <StatementTable
          caption="Datos por semana"
          corner="Semana"
          head={[1, 2, 3, 4, 5, 6, 7, 8]}
          rows={[
            { label: "MPS de A", cells: P5_A_ITEM.input.nb },
            { label: "Pendientes de A", cells: ["", 620, "", "", "", "", "", ""] },
            { label: "MPS de B", cells: P5_B_ITEM.input.nb },
            { label: "Demanda externa de Z", cells: Array(8).fill(100) },
          ]}
        />
        <p>Calcula los lanzamientos de Z.</p>
      </>
    ),
    steps: [
      {
        tex: r`NN_A:\ 190;\ 220;\ 230 \text{ (sem. 6 a 8)};\ \delta = \tfrac{640}{8} = 80;\ \text{POQ} = \sqrt{\tfrac{2 \cdot 720}{80 \cdot 2}} = 3`,
        say: "Con lote a lote, A aguanta hasta la semana 6; con sus netas sale cada cuántas semanas pedir.",
      },
      { say: "A con POQ de 3 semanas: un solo lote cubre las tres últimas.", walk: mrpWalk(P5_A_ITEM) },
      { say: "B sube sus netas al lote mínimo de 350.", walk: mrpWalk(P5_B_ITEM) },
      {
        say: "Las brutas de Z juntan los lanzamientos de A y de B y la demanda externa; se agrupan con partes-período y mínimo de 150.",
        walk: P5_Z_WALK,
      },
    ],
    answer: "Z lanza 1190 en la semana 4 y 150 en la semana 7",
    answerTex: r`LP_{Z,4} = 1190;\quad LP_{Z,7} = 150`,
  },
];

/** Los problemas del Tema 6 dibujan sus tablas dentro de los pasos (casilla a casilla), no en un dibujo aparte. */
export const MRP_FIGURES: (ExerciseFigure | null)[] = [null, null, null, null, null];
