import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import M01 from "@/components/lesson/notebook/uni-pcp/M01Explosion";
import M02 from "@/components/lesson/notebook/uni-pcp/M02Tabla";
import M03 from "@/components/lesson/notebook/uni-pcp/M03Lotes";
import M04 from "@/components/lesson/notebook/uni-pcp/M04Niveles";
import { bestGrouping, gross, mrpCost, mrpItem, poqPeriods, ppGroup } from "@/components/lesson/notebook/uni-pcp/mrp";
import { L1_NB_R, L2_LATE_ROW, L2_ROW, L3_BEST, L3_POQ, L4_C, L4_C_POQ, checkL3 } from "@/components/lesson/notebook/uni-pcp/tema4-datos";
import { M01_DOUBTS, M02_DOUBTS, M03_DOUBTS, M04_DOUBTS } from "@/components/lesson/notebook/uni-pcp/tema4-dudas";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";
import { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-pcp/MrpEjercicios";
import { MRP_FIGURES } from "@/components/lesson/notebook/ejercicios/uni-pcp/MrpApuntes";
import { mrpDoneTable, mrpWalk } from "@/components/lesson/notebook/uni-pcp/mrp-walk";
import { TableWalkView } from "@/components/lesson/notebook/ejercicios/table-walk";
import { NotebookInstant } from "@/components/lesson/notebook/tween";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto o null, dudas por hoja] */
const LESSONS = [
  ["pcp4-01", M01, 4, null, M01_DOUBTS],
  ["pcp4-02", M02, 4, null, M02_DOUBTS],
  ["pcp4-03", M03, 6, 5, M03_DOUBTS],
  ["pcp4-04", M04, 3, null, M04_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; Planificación de la Producción; Tema 6 MRP", () => {
  it("el tema 6 abre sus cuatro libretas", () => {
    const subject = UNIVERSITY_SUBJECTS.find((s) => s.slug === "planificacion-produccion")!;
    const tema4 = subject.topics.find((t) => t.slug === "tema-6")!;
    expect(tema4.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("planificacion-produccion", "tema-6", "tipos-lote")?.lesson.notebook).toBe("pcp4-03");
  });

  it("cada hoja tiene su lista de dudas", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("los cálculos coinciden con las soluciones de examen", () => {
    // Partes-período en A y pedido atrasado en B.
    const A = mrpItem({ nb: [15, 0, 15, 25, 5], pp: [1, 2], ex0: 19, ss: 5, lt: 2, rule: { kind: "PP", epp: 24 } });
    const A0 = mrpItem({ nb: [15, 0, 15, 25, 5], pp: [1, 2], ex0: 19, ss: 5, lt: 2, rule: { kind: "L4L" } });
    expect(A.rp).toEqual([0, 0, 13, 30, 0]);
    expect(A.lp).toEqual([13, 30, 0, 0, 0]);
    expect(mrpCost(A0, 24, 1).total - mrpCost(A, 24, 1).total).toBe(19);
    const B = mrpItem({ nb: gross([{ lp: A.lp, qty: 3 }], 5, [0, 5]), pp: [4, 90], ex0: 40, ss: 5, lt: 2, rule: { kind: "L4L" } });
    expect(B.late).toBe(5);
    // Varios niveles con lote a lote y comparación de costes.
    const PA = mrpItem({ nb: [0, 0, 0, 35, 0], ex0: 20, ss: 10, lt: 1, rule: { kind: "L4L" } });
    const PB = mrpItem({ nb: [20, 0, 25, 0, 26], pp: [10], ex0: 55, ss: 0, lt: 1, rule: { kind: "L4L" } });
    const nbC = gross([{ lp: PA.lp, qty: 2 }, { lp: PB.lp, qty: 0.5 }], 5, [0, 35]);
    const C = mrpItem({ nb: nbC, ex0: 44, ss: 10, lt: 1, rule: { kind: "L4L" } });
    expect(C.lp).toEqual([1, 50, 3, 0, 0]);
    expect(poqPeriods(54, 5, 27, 1).periods).toBe(3);
    const Cpp = mrpItem({ nb: nbC, ex0: 44, ss: 10, lt: 1, rule: { kind: "PP", epp: 27 } });
    expect(Cpp.rp).toEqual([0, 1, 53, 0, 0]);
    expect(mrpCost(Cpp, 27, 1).total - mrpCost(C, 27, 1).stock).toBe(57);
    // POQ, lote mínimo y partes-período con mínimo.
    expect(poqPeriods(640, 8, 720, 2).periods).toBe(3);
    const B19 = mrpItem({ nb: [100, 150, 120, 150, 120, 90, 100, 120], ex0: 400, ss: 20, lt: 2, rule: { kind: "L4L", min: 350 } });
    expect(B19.lp).toEqual([0, 350, 0, 0, 350, 0, 0, 0]);
    expect(ppGroup([990, 100, 100, 100], 400).take).toBe(3);
    // Lote en números pares.
    expect(mrpItem({ nb: [0, 9], ex0: 10, ss: 10, lt: 0, rule: { kind: "L4L", mult: 2 } }).rp).toEqual([0, 10]);
  });

  it("los números que cita la teoría", () => {
    expect(L1_NB_R[2]).toBe(85);
    expect(L2_ROW.lp).toEqual([0, 50, 30, 50, 0, 0]);
    expect(L2_LATE_ROW.late).toBe(60);
    expect(L3_POQ.periods).toBe(2);
    expect(L4_C.lp).toEqual([80, 0, 50, 0, 0, 0]);
    expect(mrpCost(L4_C, 120, 0.5).total - mrpCost(L4_C_POQ, 120, 0.5).total).toBe(70);
    expect(L3_BEST.cost).toBe(205);
    expect(bestGrouping([60, 20, 0, 90, 30, 50], 50, 1).cost).toBe(200);
  });

  it("la corrección del reto", () => {
    expect(checkL3([]).ok).toBe(false);
    expect(checkL3([2, 4]).ok).toBe(false);
    expect(checkL3([2, 3, 5]).ok).toBe(true);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      for (let page = 0; page < sheets; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 8; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    }
  }, 30_000);

  it("el reto no se aprueba sin tocar el dibujo y se resuelve cortando lotes", () => {
    openAt("pcp4-03", 5);
    render(<M03 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(check()).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "Cortar entre 2 y 3" }));
    fireEvent.click(screen.getByRole("button", { name: "Cortar entre 4 y 5" }));
    expect(check()).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "Cortar entre 4 y 5" }));
    fireEvent.click(screen.getByRole("button", { name: "Cortar entre 3 y 4" }));
    fireEvent.click(screen.getByRole("button", { name: "Cortar entre 5 y 6" }));
    expect(check()).toBe("true");
  });

  it("ejercicios del tema", () => {
    expect(EXERCISES).toHaveLength(5);
    expect(MRP_FIGURES).toHaveLength(EXERCISES.length);
    for (const e of EXERCISES) expect(e.source).toMatch(/^Problemas de repaso; \d+$/);
    for (const [k, e] of EXERCISES.entries()) expect(Boolean(MRP_FIGURES[k])).toBe(e.steps.some((s) => s.fig));
  });

  it("las figuras de los ejercicios se dibujan", () => {
    for (const Figure of MRP_FIGURES) {
      if (!Figure) continue;
      const { container } = render(<Figure beat={9} />);
      expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
      cleanup();
    }
  });

  it("el problema 1 rellena sus tablas casilla a casilla con los números de mrpItem", () => {
    const walks = EXERCISES[0]!.steps.map((s) => s.walk).filter(Boolean);
    expect(walks).toHaveLength(2);
    const value = (walk: (typeof walks)[number], row: string, col: number) => walk!.cells.find((c) => c.row === row && c.col === col)?.value;
    const [a, b] = walks;
    expect([0, 1, 2, 3, 4].map((t) => value(a, "NN", t))).toEqual(["0", "0", "13", "25", "0"]);
    expect(value(a, "RP", 2)).toBe("13");
    expect(value(a, "RP", 3)).toBe("30");
    expect(value(a, "LP", 0)).toBe("13");
    expect(value(a, "LP", 1)).toBe("30");
    expect(a!.cells.find((c) => c.row === "RP" && c.col === 2)?.num).toContain("25 > 24");
    // B: brutas de la explosión (marcan los lanzamientos de A) y el pedido atrasado en la columna inicial.
    expect(value(b, "NB", 1)).toBe("95");
    expect(b!.cells.find((c) => c.row === "NB" && c.col === 1)?.src).toEqual([{ table: "A", row: "LP", col: 1 }]);
    expect(value(b, "LP", -1)).toBe("5");
    expect(b!.tables?.map((t) => t.id)).toEqual(["A", "B"]);
    for (const w of walks) for (const c of w!.cells) expect(`${c.num} ${c.sym ?? ""} ${c.value}`).not.toMatch(/NaN|undefined|Infinity/);
  });

  it("los problemas 2, 4 y 5 llegan por la tabla a los lanzamientos de la solución", () => {
    const lp = (exercise: number, table: string) => {
      const walk = EXERCISES[exercise]!.steps.map((s) => s.walk).find((w) => w?.cells.some((c) => c.table === table));
      return [0, 1, 2, 3, 4, 5, 6, 7].map((t) => walk!.cells.find((c) => c.table === table && c.row === "LP" && c.col === t)?.value ?? "");
    };
    expect(lp(1, "C").slice(0, 5)).toEqual(["1", "50", "3", "", ""]);
    expect(lp(1, "D").slice(0, 5)).toEqual(["", "15", "", "", ""]);
    expect(lp(1, "E").slice(0, 5)).toEqual(["", "25", "6", "", ""]);
    expect(lp(3, "C").slice(0, 5)).toEqual(["17", "", "", "", ""]);
    expect(lp(3, "B").slice(0, 5)).toEqual(["", "10", "", "", ""]);
    expect(lp(4, "Z")).toEqual(["", "", "", "1190", "", "", "150", ""]);
    for (const e of EXERCISES)
      for (const step of e.steps)
        for (const c of step.walk?.cells ?? []) expect(`${c.num} ${c.sym ?? ""} ${c.value} ${c.why ?? ""}`, e.title).not.toMatch(/NaN|undefined|Infinity/);
  });

  it("el paso con tabla se recorre con su controlador", () => {
    const item = { id: "X", title: "X", input: { nb: [0, 30], ex0: 10, ss: 5, lt: 1, rule: { kind: "L4L" } } } as const;
    const walk = mrpWalk(item, [mrpDoneTable({ ...item, id: "Y", title: "Y" })]);
    render(
      <NotebookInstant value>
        <TableWalkView walk={walk} />
      </NotebookInstant>,
    );
    // Paso asentado: se ve completo, en la última casilla.
    expect(screen.getByText(`Casilla ${walk.cells.length} de ${walk.cells.length}`)).toBeTruthy();
    fireEvent.change(screen.getByRole("slider", { name: "Casilla de la tabla" }), { target: { value: "0" } });
    expect(screen.getByText(`Casilla 1 de ${walk.cells.length}`)).toBeTruthy();
    expect(screen.getByTestId("table-walk-calc").textContent).toMatch(/Necesidad neta; semana 1/);
    expect(screen.getByTestId("walk-table-X").querySelector('[data-state="cur"]')?.textContent).toBe("0");
    fireEvent.click(screen.getByRole("button", { name: "Casilla siguiente" }));
    expect(screen.getByText(`Casilla 2 de ${walk.cells.length}`)).toBeTruthy();
  });
});
