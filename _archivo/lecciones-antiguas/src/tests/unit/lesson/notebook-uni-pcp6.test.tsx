import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import S01 from "@/components/lesson/notebook/uni-pcp/S01Notacion";
import S02 from "@/components/lesson/notebook/uni-pcp/S02Reglas";
import S03 from "@/components/lesson/notebook/uni-pcp/S03RatioCritico";
import S04 from "@/components/lesson/notebook/uni-pcp/S04Preparaciones";
import S05 from "@/components/lesson/notebook/uni-pcp/S05Johnson";
import S06 from "@/components/lesson/notebook/uni-pcp/S06Heuristicas";
import S07 from "@/components/lesson/notebook/uni-pcp/S07Jackson";
import S08 from "@/components/lesson/notebook/uni-pcp/S08Carga";
import {
  bestAssignment, cds, edd, flowShop, indexMethod, jackson, jobShop, johnson, kauffman, measures, mooreHodgson, neh, palmer,
  rotSequence, setupTotal, spt, threeToTwo, wspt,
} from "@/components/lesson/notebook/uni-pcp/seq";
import {
  L1_JOBS, L2_CHALLENGE, L2_JOBS, L2_MH, L3_PRODUCTS, L4_CHALLENGE, L4_SETUP, L5_CHALLENGE, L5_JOBS, L5_THREE, L6_JOBS, L7_ROUTES,
  L8_CHALLENGE, L8_LOAD, checkL2, checkL4, checkL5, checkL8,
} from "@/components/lesson/notebook/uni-pcp/tema6-datos";
import {
  S01_DOUBTS, S02_DOUBTS, S03_DOUBTS, S04_DOUBTS, S05_DOUBTS, S06_DOUBTS, S07_DOUBTS, S08_DOUBTS,
} from "@/components/lesson/notebook/uni-pcp/tema6-dudas";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";
import { EXERCISES } from "@/components/lesson/notebook/ejercicios/uni-pcp/SecuenciacionEjercicios";
import { SECUENCIACION_FIGURES } from "@/components/lesson/notebook/ejercicios/uni-pcp/SecuenciacionApuntes";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto o null, dudas por hoja] */
const LESSONS = [
  ["pcp6-01", S01, 3, null, S01_DOUBTS],
  ["pcp6-02", S02, 6, 5, S02_DOUBTS],
  ["pcp6-03", S03, 4, null, S03_DOUBTS],
  ["pcp6-04", S04, 4, 3, S04_DOUBTS],
  ["pcp6-05", S05, 4, 3, S05_DOUBTS],
  ["pcp6-06", S06, 4, null, S06_DOUBTS],
  ["pcp6-07", S07, 3, null, S07_DOUBTS],
  ["pcp6-08", S08, 5, 4, S08_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const program = (jobs: number[]) => {
  for (const j of jobs) fireEvent.click(screen.getByRole("button", { name: `Programar J${j + 1}` }));
};

describe("University; Planificación de la Producción; Tema 7 Secuenciación de tareas", () => {
  it("el tema 7 abre sus ocho libretas", () => {
    const subject = UNIVERSITY_SUBJECTS.find((s) => s.slug === "planificacion-produccion")!;
    const tema6 = subject.topics.find((t) => t.slug === "tema-7")!;
    expect(tema6.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("planificacion-produccion", "tema-7", "regla-johnson")?.lesson.notebook).toBe("pcp6-05");
  });

  it("cada hoja tiene su lista de dudas", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("los números que cita la teoría", () => {
    // Lección 1: J2 y J4 llegan tarde.
    expect(measures(L1_JOBS, [0, 1, 2, 3]).T).toEqual([0, 1, 0, 1]);
    // Lección 2.
    expect(measures(L2_JOBS, spt(L2_JOBS)).sumC).toBe(50);
    expect(measures(L2_JOBS, [0, 1, 2, 3, 4]).sumC).toBe(57);
    expect(measures(L2_JOBS, wspt(L2_JOBS)).sumWC).toBe(90);
    expect(measures(L2_JOBS, spt(L2_JOBS)).sumWC).toBe(106);
    expect(measures(L2_JOBS, edd(L2_JOBS)).Tmax).toBe(2);
    expect(measures(L2_JOBS, edd(L2_JOBS)).late).toBe(2);
    expect(measures(L2_MH, edd(L2_MH)).late).toBe(4);
    expect(mooreHodgson(L2_MH).removed).toEqual([2, 4]);
    // Lección 3: ROT da J3–J1–J2 y RC, J1–J3–J2.
    expect(rotSequence(L3_PRODUCTS, 3, "rot").map((s) => s.pick)).toEqual([2, 0, 1]);
    expect(rotSequence(L3_PRODUCTS, 3, "rc").map((s) => s.pick)).toEqual([0, 2, 1]);
    // Lección 4.
    expect(setupTotal(L4_SETUP, [0, 1, 2, 3])).toBe(9);
    expect(Math.min(...kauffman(L4_SETUP).map((k) => k.total))).toBe(6);
    // Lección 5.
    expect(flowShop(L5_JOBS, [0, 1, 2, 3, 4]).Cmax).toBe(27);
    expect(flowShop(L5_JOBS, johnson(L5_JOBS).seq).Cmax).toBe(26);
    expect(flowShop(L5_THREE, johnson(threeToTwo(L5_THREE)).seq).Cmax).toBe(29);
    // Lección 6.
    expect(cds(L6_JOBS).map((c) => c.Cmax)).toEqual([37, 34]);
    expect(flowShop(L6_JOBS, palmer(L6_JOBS).seq).Cmax).toBe(34);
    expect(flowShop(L6_JOBS, neh(L6_JOBS).seq).Cmax).toBe(34);
    // Lección 7.
    const jk = jackson(L7_ROUTES);
    expect(jobShop(L7_ROUTES, [jk.m1, jk.m2]).Cmax).toBe(21);
    // Lección 8.
    expect(indexMethod(L8_LOAD).steps).toHaveLength(3);
    expect(bestAssignment(L8_LOAD).cost).toBe(570);
  });

  it("la corrección de los retos", () => {
    expect(checkL2([0, 2, 4, 5, 1, 3]).ok).toBe(true);
    expect(checkL2(edd(L2_CHALLENGE)).ok).toBe(false);
    expect(checkL2([0, 1]).ok).toBe(false);
    expect(checkL4([2, 3, 0, 1, 4]).ok).toBe(true);
    expect(checkL4([0, 1, 2, 3, 4]).ok).toBe(false);
    expect(checkL5(johnson(L5_CHALLENGE).seq).ok).toBe(true);
    expect(checkL5([0, 1, 2, 3, 4]).ok).toBe(false);
    expect(checkL8([0, 0, 0, 1, 1]).ok).toBe(true);
    expect(checkL8([1, 1, 0, 1, 1]).message).toMatch(/No cabe/);
    expect(checkL8([-1, 0, 0, 1, 1]).ok).toBe(false);
    expect(bestAssignment(L8_CHALLENGE).cost).toBe(410);
    expect(setupTotal(L4_CHALLENGE, [2, 3, 0, 1, 4])).toBe(9);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of LESSONS) {
      for (let page = 0; page < sheets; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        expect(container.innerHTML).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    }
  }, 30_000);

  it("ningún reto se aprueba sin tocar el dibujo, y se resuelven manipulándolo", () => {
    for (const [id, Lesson, , reto] of LESSONS) {
      if (reto === null) continue;
      openAt(id, reto);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }

    openAt("pcp6-02", 5);
    render(<S02 />);
    program([0, 1, 2]);
    fireEvent.click(screen.getByRole("button", { name: "Quitar el último" }));
    fireEvent.click(screen.getByRole("button", { name: "Quitar el último" }));
    program([2, 4, 5, 1, 3]);
    expect(check()).toBe("true");
    cleanup();

    openAt("pcp6-04", 3);
    render(<S04 />);
    program([4, 0, 1, 2, 3]);
    expect(check()).toBe("true");
    cleanup();

    openAt("pcp6-05", 3);
    render(<S05 />);
    program([1, 3, 2, 4, 0]);
    expect(check()).toBe("true");
    cleanup();

    openAt("pcp6-08", 4);
    render(<S08 />);
    for (const [job, m] of [[1, 1], [1, 2], [2, 1], [3, 1], [4, 2], [5, 2]] as const)
      fireEvent.click(screen.getByRole("button", { name: `J${job} a M${m}` }));
    expect(check()).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "J1 a M1" }));
    expect(check()).toBe("true");
  });

  it("ejercicios del tema", () => {
    expect(EXERCISES).toHaveLength(13);
    expect(SECUENCIACION_FIGURES).toHaveLength(EXERCISES.length);
    for (const e of EXERCISES) expect(e.source).toMatch(/^Problemas de repaso; \d+$/);
    for (const [k, e] of EXERCISES.entries()) {
      const figure = SECUENCIACION_FIGURES[k];
      expect(Boolean(figure)).toBe(e.steps.some((s) => s.fig));
    }
  });

  it("las figuras de los ejercicios se dibujan", () => {
    for (const Figure of SECUENCIACION_FIGURES) {
      if (!Figure) continue;
      const { container } = render(<Figure beat={9} />);
      expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
      cleanup();
    }
  });

  it("los programas paso a paso llegan a las secuencias y fines de la solución", () => {
    const walkOf = (exercise: number, step: number) => EXERCISES[exercise]!.steps[step]!.walk!;
    const order = (exercise: number, step: number) => walkOf(exercise, step).cells.map((c) => c.value).join(" ");
    expect(order(1, 0)).toBe("J2 J3 J4 J5 J1");
    expect(order(1, 2)).toBe("J2 J3 J5 J4 J1");
    expect(order(1, 4)).toBe("J3 J4 J2 J5 J1");
    expect(order(2, 0)).toBe("J3 J2 J6 J4 J1 J5");
    expect(order(2, 2)).toBe("J2 J3 J5 J4 J6 J1");
    expect(order(2, 4)).toBe("J6 J1 J3 J2 J4 J5");
    expect(order(3, 1)).toBe("J3 J2 J4 J1");
    expect(order(4, 1)).toBe("J4 J2 J5 J1 J3");
    // Lotes contra almacén: la columna «Elige» de cada arranque.
    expect(walkOf(5, 0).cells.filter((c) => c.col === 4).map((c) => c.value)).toEqual(["J3", "J4", "J1", "J2"]);
    // Talleres: la última frase da el makespan.
    expect(walkOf(8, 4).cells.at(-1)!.why).toMatch(/Cmax = 58/);
    expect(walkOf(9, 3).cells.at(-1)!.why).toMatch(/Cmax = 17/);
    // Secuencias montadas sobre tablas.
    const seqCells = (exercise: number, step: number, table: string) =>
      walkOf(exercise, step).cells.filter((c) => c.table === table).sort((a, b) => a.col! - b.col!).map((c) => c.value).join(" ");
    expect(seqCells(8, 3, "sec")).toBe("J10 J1 J9 J2 J3 J7 J8 J4 J5 J6");
    for (const k of [1, 2, 3]) expect(seqCells(9, k - 1, `sec${k}`)).toBe("J2 J4 J3 J1");
    expect(seqCells(9, 4, "secP")).toBe("J2 J4 J3 J1");
    expect(walkOf(9, 4).cells.filter((c) => c.table === "I").map((c) => c.value)).toEqual(["−6", "11", "0", "4"]);
    // Kauffman: sumas de cada rama completa y ramas que mueren.
    const sums = (exercise: number) => walkOf(exercise, 1).cells.filter((c) => c.col === 5).map((c) => `${c.row} ${c.value}`);
    expect(sums(6)).toEqual(["J1 10", "J2a 14", "J2b 15", "J3 13", "J4 11", "J5 9"]);
    expect(sums(7)).toContain("J3 11");
    expect(walkOf(7, 1).cells.filter((c) => c.value === "✗").length).toBeGreaterThan(0);
    expect(walkOf(7, 0).cells.find((c) => c.row === "J3" && c.col === 4)?.value).toBe("✗");
    // Jackson: orden de cada máquina.
    const machineOrder = (exercise: number, row: string) =>
      walkOf(exercise, 2).cells.filter((c) => c.row === row).map((c) => c.value).join(" ");
    expect(machineOrder(10, "M1")).toBe("J2 J3 J6 J4 J1 J8");
    expect(machineOrder(10, "M2")).toBe("J1 J8 J5 J7 J2 J3 J6");
    expect(machineOrder(11, "M1")).toBe("J1 J4 J5 J3 J2");
    expect(machineOrder(11, "M2")).toBe("J3 J2 J1 J4");
    expect(walkOf(10, 4).cells.filter((c) => c.row === "L").map((c) => c.value)).toEqual(["3", "1", "0", "−1", "−5", "2", "−3", "−1"]);
    // Índices: costes, minutos, índices y cargas de cada paso.
    expect(walkOf(12, 0).cells.map((c) => c.value).slice(0, 4)).toEqual(["560", "720", "340", "270"]);
    expect(walkOf(12, 1).cells.map((c) => c.value).slice(0, 2)).toEqual(["506", "657"]);
    expect(walkOf(12, 2).cells.find((c) => c.row === "J1" && c.col === 1)?.value).toBe("1,29");
    const totals = (step: number) => walkOf(12, step).cells.filter((c) => c.row === "Total").map((c) => c.value);
    expect(totals(3)).toEqual(["2235", "937"]);
    expect(totals(4)).toEqual(["1729", "1594"]);
    expect(totals(5)).toEqual(["1936", "1462"]);
    expect(walkOf(10, 3).cells.some((c) => /Cmax = 23/.test(c.why ?? ""))).toBe(true);
    expect(walkOf(11, 3).cells.some((c) => /Cmax = 9/.test(c.why ?? ""))).toBe(true);
    for (const e of EXERCISES)
      for (const step of e.steps) {
        const walk = step.walk;
        if (!walk) continue;
        for (const c of walk.cells) expect(`${c.num} ${c.sym ?? ""} ${c.value} ${c.why ?? ""}`, e.title).not.toMatch(/NaN|undefined|Infinity/);
        if (walk.figure)
          for (const at of [0, walk.cells.length - 1]) {
            const { container } = render(<svg>{walk.figure(at)}</svg>);
            expect(container.innerHTML, e.title).not.toMatch(/NaN|Infinity/);
            cleanup();
          }
      }
  });
});
