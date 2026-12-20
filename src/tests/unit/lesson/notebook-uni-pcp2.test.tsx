import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import G01 from "@/components/lesson/notebook/uni-pcp/G01Agregado";
import G02 from "@/components/lesson/notebook/uni-pcp/G02Estrategias";
import G03 from "@/components/lesson/notebook/uni-pcp/G03Costes";
import G04 from "@/components/lesson/notebook/uni-pcp/G04Tabular";
import G05 from "@/components/lesson/notebook/uni-pcp/G05Recursos";
import G06 from "@/components/lesson/notebook/uni-pcp/G06Modelo";
import G07 from "@/components/lesson/notebook/uni-pcp/G07Jerarquia";
import { chaseShifts, levelShifts, rrp, whatIf } from "@/components/lesson/notebook/uni-pcp/agregado";
import { CH3_EXAMPLE, L2_CHASE, L2_LEVEL, L3_CHASE_COST, L3_LEVEL_COST, L4_PLAN, L5_RRP, checkCh2, checkCh3, checkDis } from "@/components/lesson/notebook/uni-pcp/tema2-datos";
import { G01_DOUBTS, G02_DOUBTS, G03_DOUBTS, G04_DOUBTS, G05_DOUBTS, G06_DOUBTS, G07_DOUBTS } from "@/components/lesson/notebook/uni-pcp/tema2-dudas";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";
import { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-pcp/AgregadoEjercicios";
import { AGREGADO_FIGURES } from "@/components/lesson/notebook/ejercicios/uni-pcp/AgregadoApuntes";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, dudas por hoja] */
const LESSONS = [
  ["pcp2-07", G07, 6, G07_DOUBTS],
  ["pcp2-01", G01, 4, G01_DOUBTS],
  ["pcp2-02", G02, 5, G02_DOUBTS],
  ["pcp2-03", G03, 4, G03_DOUBTS],
  ["pcp2-04", G04, 4, G04_DOUBTS],
  ["pcp2-05", G05, 3, G05_DOUBTS],
  ["pcp2-06", G06, 4, G06_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; Planificación de la Producción; Tema 3 Planificación agregada", () => {
  it("el tema 3 abre sus siete libretas", () => {
    const subject = UNIVERSITY_SUBJECTS.find((s) => s.slug === "planificacion-produccion")!;
    const tema2 = subject.topics.find((t) => t.slug === "tema-3")!;
    expect(tema2.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("planificacion-produccion", "tema-3", "metodo-tabular")?.lesson.notebook).toBe("pcp2-04");
  });

  it("cada hoja tiene su lista de dudas", () => {
    for (const [, , sheets, doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("los cálculos coinciden con las soluciones de examen", () => {
    // Método tabular: precocinados y repostería con 5 obreros.
    const w = whatIf({
      days: [22, 20, 19, 22, 22, 20],
      needB: [50000, 43000, 60000, 42000, 40000, 34000],
      needA: [29515, 29754, 28369, 28552, 26919, 28565],
      workers: 5,
      rateA: 500,
      rateB: 1000,
      maxStock: 10000,
      maxSub: 15000,
      cost: { stock: 0.6, sub: 0.1, short: 0.2 },
    });
    expect(w.need).toEqual([4.96, 5.08, 6.14, 4.5, 3.77, 3.56]);
    expect(w.stock).toEqual([440, 0, 0, 5500, 10000, 10000]);
    expect(w.sub).toEqual([0, 1600, 15000, 0, 0, 0]);
    expect([w.costStock, w.costSub, w.costShort, w.total]).toEqual([15564, 1660, 1332, 18556]);
    // Lista de recursos con dos líneas.
    const p = rrp(
      [
        { qty: 2500, families: [{ mix: 0.2, use: [0.1, 0.1, 0] }, { mix: 0.2, use: [0.5, 0, 0] }, { mix: 0.2, use: [0.5, 0.2, 0.2] }, { mix: 0.1, use: [1, 0, 1] }, { mix: 0.1, use: [0.2, 0.1, 0] }] },
        { qty: 1250, families: [{ mix: 0.3, use: [1, 0, 1] }, { mix: 0.4, use: [1.5, 1.25, 0] }, { mix: 0.3, use: [1, 0, 0] }] },
      ],
      [2000, 1000, 200],
    );
    expect(p.total).toEqual([2350, 800, 725]);
    // Taller: nivelar 9 semanas y perseguir 4.
    const lv = levelShifts(70, 20, Array(9).fill(90), [8, 10, 10, 10, 10, 8, 10, 10, 10]);
    expect(lv.perShift).toBe(10);
    expect(lv.backlog).toEqual([80, 70, 60, 50, 40, 50, 40, 30, 20]);
    const ch = chaseShifts(20, [19, 18, 17, 16], [139, 129, 139, 111], [10, 10, 10, 8]);
    expect(ch.production).toEqual([140, 130, 140, 112]);
    expect(ch.perShift).toEqual([14, 13, 14, 14]);
  });

  it("los números que cita la teoría", () => {
    expect(L2_LEVEL.min).toBe(14);
    expect(Math.round(L2_LEVEL.average)).toBe(12);
    expect(L2_CHASE).toEqual([11, 13, 16, 15, 9, 9]);
    expect(L3_LEVEL_COST.total).toBe(183120);
    expect(L3_CHASE_COST.total).toBe(175040);
    expect(L4_PLAN.need).toEqual([2.25, 3.15, 2.25]);
    expect(L4_PLAN.total).toBe(1860);
    expect(L5_RRP.total).toEqual([980, 320]);
  });

  it("la corrección de los retos", () => {
    expect(checkCh2(13).ok).toBe(false);
    expect(checkCh2(15).ok).toBe(false);
    expect(checkCh2(14).ok).toBe(true);
    expect(checkCh3([12, 12, 12, 12, 12, 12]).ok).toBe(false);
    expect(checkCh3(L2_CHASE).ok).toBe(false);
    expect(checkCh3(CH3_EXAMPLE).ok).toBe(true);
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

  it("el reto de la plantilla fija se resuelve con los botones del dibujo", () => {
    openAt("pcp2-02", 4);
    render(<G02 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(check()).toBe("false");
    const more = screen.getByRole("button", { name: "Un obrero más" });
    for (let k = 0; k < 5; k += 1) fireEvent.click(more);
    expect(check()).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "Un obrero menos" }));
    expect(check()).toBe("true");
  });

  it("el reto del plan mixto se resuelve cambiando la plantilla de cada mes", () => {
    openAt("pcp2-03", 3);
    render(<G03 />);
    expect(check()).toBe("false");
    const step = (t: number, d: 1 | -1, times: number) => {
      const b = screen.getByRole("button", { name: `Un obrero ${d > 0 ? "más" : "menos"} en el mes ${t}` });
      for (let k = 0; k < times; k += 1) fireEvent.click(b);
    };
    step(2, 1, 1);
    step(3, 1, 3);
    step(4, 1, 3);
    step(5, -1, 3);
    step(6, -1, 3);
    expect(check()).toBe("true");
  });

  it("el reto de desagregar se resuelve con los botones de cada artículo", () => {
    expect(checkDis([160, 160, 160]).ok).toBe(false);
    expect(checkDis([160, 80, 240]).ok).toBe(true);
    openAt("pcp2-07", 5);
    render(<G07 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(check()).toBe("false");
    for (let k = 0; k < 4; k += 1) fireEvent.click(screen.getByRole("button", { name: "Artículo B: 20 menos" }));
    expect(check()).toBe("false");
    for (let k = 0; k < 4; k += 1) fireEvent.click(screen.getByRole("button", { name: "Artículo C: 20 más" }));
    expect(check()).toBe("true");
  });

  it("ejercicios del tema", () => {
    expect(EXERCISES).toHaveLength(4);
    expect(AGREGADO_FIGURES).toHaveLength(EXERCISES.length);
    for (const e of EXERCISES) expect(e.source).toMatch(/^Problemas de repaso; \d+$/);
    for (const [k, e] of EXERCISES.entries()) expect(Boolean(AGREGADO_FIGURES[k])).toBe(e.steps.some((s) => s.fig));
  });

  it("las figuras de los ejercicios se dibujan", () => {
    for (const Figure of AGREGADO_FIGURES) {
      if (!Figure) continue;
      const { container } = render(<Figure beat={9} />);
      expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
      cleanup();
    }
  });

  it("las tablas paso a paso llegan a los valores de la solución", () => {
    const walkOf = (exercise: number, step: number) => EXERCISES[exercise]!.steps[step]!.walk!;
    const row = (exercise: number, step: number, key: string) =>
      walkOf(exercise, step)
        .cells.filter((c) => c.row === key)
        .map((c) => `${c.col! + 1}:${c.value.replace(/\u202F/g, " ")}`)
        .join(" ");
    expect(row(0, 1, "W")).toBe("1:4,96 2:5,08 3:6,14 4:4,5 5:3,77 6:3,56");
    expect(row(0, 1, "S")).toBe("1:440 4:5500 5:10 000 6:10 000");
    expect(row(0, 1, "Sub")).toBe("2:1600 3:15 000");
    expect(row(0, 1, "No")).toBe("3:6660");
    expect(row(0, 3, "Rep")).toBe("1:50 000 2:41 400 3:38 340 4:42 000 5:40 000 6:34 000");
    expect(row(0, 3, "Pre")).toBe("1:29 955 2:29 314 3:28 369 4:34 052 5:31 419 6:28 565");
    expect(row(1, 3, "B")).toBe("1:80 2:70 3:60 4:50 5:40 6:50 7:40 8:30 9:20");
    expect(row(1, 4, "P")).toBe("10:140 11:130 12:140 13:112");
    expect(row(1, 5, "Mec")).toBe("10:14 11:13 12:14 13:14");
    expect(row(2, 1, "L1")).toBe("1:0,34 2:0,07 3:0,14");
    expect(row(2, 3, "Total")).toBe("1:2350 2:800 3:725");
    expect(row(2, 4, "%")).toBe("1:117,5 % 2:80 % 3:362,5 %");
    for (const e of EXERCISES)
      for (const step of e.steps)
        for (const c of step.walk?.cells ?? []) expect(`${c.num} ${c.sym ?? ""} ${c.value} ${c.why ?? ""}`, e.title).not.toMatch(/NaN|undefined|Infinity/);
  });
});
