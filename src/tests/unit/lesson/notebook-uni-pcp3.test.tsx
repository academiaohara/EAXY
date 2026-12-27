import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A01 from "@/components/lesson/notebook/uni-pcp/A01Mps";
import A02 from "@/components/lesson/notebook/uni-pcp/A02Dtf";
import A03 from "@/components/lesson/notebook/uni-pcp/A03Atp";
import A04 from "@/components/lesson/notebook/uni-pcp/A04DosNiveles";
import A05 from "@/components/lesson/notebook/uni-pcp/A05Cartera";
import { atp, chasePlan, changeCost, levelPlan, mpsDemand, mpsItem, optionForecast, optionMps } from "@/components/lesson/notebook/uni-pcp/mps";
import { CH_ROW, L1_ROW, L2_ROW, L3_ATP, L3_ATP_BIG, L4_OPT, L4_OPT_FORECAST, L5_CHASE_COST, L5_LEVEL, checkCh } from "@/components/lesson/notebook/uni-pcp/tema3-datos";
import { A01_DOUBTS, A02_DOUBTS, A03_DOUBTS, A04_DOUBTS, A05_DOUBTS } from "@/components/lesson/notebook/uni-pcp/tema3-dudas";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";
import { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-pcp/MpsEjercicios";
import { MPS_FIGURES } from "@/components/lesson/notebook/ejercicios/uni-pcp/MpsApuntes";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) => localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto o null, dudas por hoja] */
const LESSONS = [
  ["pcp3-01", A01, 4, null, A01_DOUBTS],
  ["pcp3-02", A02, 4, 3, A02_DOUBTS],
  ["pcp3-03", A03, 3, null, A03_DOUBTS],
  ["pcp3-04", A04, 4, null, A04_DOUBTS],
  ["pcp3-05", A05, 4, null, A05_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("University; Planificación de la Producción; Tema 4 MPS y ATP", () => {
  it("el tema 4 abre sus cinco libretas", () => {
    const subject = UNIVERSITY_SUBJECTS.find((s) => s.slug === "planificacion-produccion")!;
    const tema3 = subject.topics.find((t) => t.slug === "tema-4")!;
    expect(tema3.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("planificacion-produccion", "tema-4", "atp")?.lesson.notebook).toBe("pcp3-03");
  });

  it("cada hoja tiene su lista de dudas", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("los cálculos coinciden con las soluciones de examen", () => {
    // MPS y ATP con DTF 3 y corrección de negativos.
    const firm = [89, 134, 85, 90, 120, 100, 5, 0];
    const r1 = mpsItem({ demand: mpsDemand([100, 120, 90, 80, 80, 80, 80, 80], firm, 3), i0: 25, lot: { kind: "mult", q: 150 } });
    expect(r1.mps).toEqual([150, 150, 0, 150, 150, 0, 150, 150]);
    const a1 = atp(25, r1.mps, firm);
    expect(a1.raw).toEqual([86, -69, null, 60, -70, null, 145, 150]);
    expect(a1.atp).toEqual([7, 0, null, 0, 0, null, 145, 150]);
    // Dos niveles con DTF 2.
    const f2 = [200, 200, 0, 200, 200, 0];
    const p2 = [205, 82, 3, 52, 23, 0];
    const c2 = mpsItem({ demand: mpsDemand(f2, p2, 2), i0: 100, lot: { kind: "mult", q: 100 } });
    expect(c2.inv).toEqual([95, 13, 10, 10, 10, 10]);
    expect(atp(100, c2.mps, p2).atp).toEqual([10, null, null, 148, 177, null]);
    const of2 = optionForecast(f2, p2, 0.6, 2);
    expect(of2).toEqual([0, 0, 0, 89, 107, 0]);
    const o2 = optionMps({ forecast: of2, firm: [115, 35, 0, 15, 10, 0], i0: 20, lot: { kind: "mult", q: 50 } });
    expect(o2.inv).toEqual([5, 20, 20, 16, 49, 49]);
    // Lote mínimo y opción con una semana de fabricación.
    const c3 = mpsItem({ demand: mpsDemand([70, 100, 100, 100, 100], [80, 55, 15, 0, 2]), i0: 150, lot: { kind: "min", q: 60 } });
    expect(c3.mps).toEqual([0, 60, 70, 100, 100]);
    const o3 = optionMps({ forecast: optionForecast([70, 100, 100, 100, 100], [80, 55, 15, 0, 2], 0.5, 2), firm: [75, 12, 3, 0, 0], i0: 100, lot: { kind: "mult", q: 30 }, lt: 1 });
    expect(o3.inv).toEqual([25, 13, 27, 7, 18]);
    expect(o3.start).toEqual([0, 60, 30, 60, 0]);
    // Cartera: nivelar y perseguir.
    const lv = levelPlan(300, 150, Array(9).fill(205), [22, 20, 23, 18, 22, 21, 21, 23, 20]);
    expect(lv.rate).toBe(10.5);
    expect(lv.backlog.at(-1)).toBe(150);
    const ch = chasePlan(100, [90, 80, 70, 60, 60], [100, 90, 100, 110, 100]);
    expect(ch.production).toEqual([110, 100, 110, 120, 100]);
    expect(changeCost(110, ch.production, 15, 10)).toBe(600);
  });

  it("los números que cita la teoría", () => {
    expect(L1_ROW.mps).toEqual([0, 100, 0, 100, 100, 0]);
    expect(L2_ROW.mps).toEqual([100, 0, 100, 0, 100, 100]);
    expect(L3_ATP.atp[1]).toBe(30);
    expect(L3_ATP_BIG.raw[3]).toBe(-20);
    expect(L3_ATP_BIG.atp[1]).toBe(10);
    expect(L4_OPT_FORECAST).toEqual([0, 0, 18, 24, 29]);
    expect(L4_OPT.mps).toEqual([40, 0, 40, 40, 0]);
    expect(L5_LEVEL.rate).toBe(5.75);
    expect(L5_CHASE_COST).toBe(700);
  });

  it("la corrección del reto", () => {
    expect(CH_ROW.mps).toEqual([60, 0, 60, 60, 0, 60]);
    expect(checkCh([0, 0, 0, 0, 0, 0]).ok).toBe(false);
    expect(checkCh([1, 1, 0, 1, 0, 1]).ok).toBe(false);
    expect(checkCh([1, 0, 1, 1, 0, 1]).ok).toBe(true);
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

  it("el reto no se aprueba sin tocar el dibujo y se resuelve poniendo lotes en la tabla", () => {
    openAt("pcp3-02", 3);
    render(<A02 />);
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(check()).toBe("false");
    const cell = (t: number) => screen.getByRole("button", { name: `Lotes del MPS en la semana ${t}` });
    fireEvent.click(cell(1));
    fireEvent.click(cell(2));
    fireEvent.click(cell(4));
    expect(check()).toBe("false");
    fireEvent.click(cell(2));
    fireEvent.click(cell(2));
    fireEvent.click(cell(3));
    fireEvent.click(cell(6));
    expect(check()).toBe("true");
  });

  it("ejercicios del tema", () => {
    expect(EXERCISES).toHaveLength(5);
    expect(MPS_FIGURES).toHaveLength(EXERCISES.length);
    for (const e of EXERCISES) expect(e.source).toMatch(/^Problemas de repaso; \d+$/);
    for (const [k, e] of EXERCISES.entries()) expect(Boolean(MPS_FIGURES[k])).toBe(e.steps.some((s) => s.fig));
  });

  it("las figuras de los ejercicios se dibujan", () => {
    for (const Figure of MPS_FIGURES) {
      if (!Figure) continue;
      const { container } = render(<Figure beat={9} />);
      expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
      cleanup();
    }
  });

  it("las tablas paso a paso llegan a los valores de la solución", () => {
    const walkOf = (exercise: number, step: number) => EXERCISES[exercise]!.steps[step]!.walk!;
    /** Valor final de cada casilla de una fila (la última escritura manda, como en las correcciones del ATP). */
    const row = (exercise: number, step: number, key: string, table?: string) => {
      const out = new Map<number, string>();
      for (const c of walkOf(exercise, step).cells) if (c.row === key && (!table || c.table === table)) out.set(c.col!, c.value);
      return [...out.entries()].sort((a, b) => a[0] - b[0]).map(([col, v]) => `${col + 1}:${v}`).join(" ");
    };
    expect(row(0, 0, "D")).toBe("1:89 2:134 3:85 4:90 5:120 6:100 7:80 8:80");
    expect(row(0, 1, "MPS")).toBe("1:150 2:150 4:150 5:150 7:150 8:150");
    expect(row(0, 1, "I")).toBe("1:86 2:102 3:17 4:77 5:107 6:7 7:77 8:147");
    expect(row(0, 2, "ATP")).toBe("1:7 2:0 4:0 5:0 7:145 8:150");
    expect(walkOf(0, 2).cells.find((c) => c.row === "ATP" && c.col === 1)?.value).toBe("−69");
    expect(row(1, 0, "I")).toBe("1:95 2:13 3:10 4:10 5:10 6:10");
    expect(row(1, 1, "ATP")).toBe("1:10 4:148 5:177");
    expect(row(1, 2, "Prev", "O")).toBe("1:0 2:0 3:0 4:89 5:107 6:0");
    expect(row(1, 3, "I", "O")).toBe("1:5 2:20 3:20 4:16 5:49 6:49");
    expect(row(1, 4, "ATP", "O")).toBe("1:5 2:15 4:85 5:140");
    expect(row(2, 1, "MPS")).toBe("2:60 3:70 4:100 5:100");
    expect(row(2, 2, "ATP")).toBe("1:70 2:5 3:55 4:100 5:98");
    expect(row(2, 4, "I", "P")).toBe("1:25 2:13 3:27 4:7 5:18");
    expect(row(2, 5, "Emp", "P")).toBe("2:60 3:30 4:60");
    expect(row(3, 2, "P")).toBe("1:231 2:210 3:241,5 4:189 5:231 6:220,5 7:220,5 8:241,5 9:210");
    expect(row(3, 3, "B")).toBe("1:274 2:269 3:232,5 4:248,5 5:222,5 6:207 7:191,5 8:155 9:150");
    expect(row(4, 0, "B*")).toBe("1:90 2:80 3:70 4:60 5:60");
    expect(row(4, 1, "P")).toBe("1:110 2:100 3:110 4:120 5:100");
    expect(row(4, 2, "€")).toBe("1:0 2:100 3:150 4:150 5:200");
    for (const e of EXERCISES)
      for (const step of e.steps)
        for (const c of step.walk?.cells ?? []) expect(`${c.num} ${c.sym ?? ""} ${c.value} ${c.why ?? ""}`, e.title).not.toMatch(/NaN|undefined|Infinity/);
  });
});
