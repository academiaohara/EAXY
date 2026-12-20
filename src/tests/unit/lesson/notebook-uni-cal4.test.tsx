import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import V01 from "@/components/lesson/notebook/uni-calc/V01Funciones";
import V02 from "@/components/lesson/notebook/uni-calc/V02Limites";
import V03 from "@/components/lesson/notebook/uni-calc/V03Parciales";
import V04 from "@/components/lesson/notebook/uni-calc/V04Plano";
import V05 from "@/components/lesson/notebook/uni-calc/V05Gradiente";
import V06 from "@/components/lesson/notebook/uni-calc/V06Segundas";
import V07 from "@/components/lesson/notebook/uni-calc/V07Cadena";
import V08 from "@/components/lesson/notebook/uni-calc/V08Extremos";
import V09 from "@/components/lesson/notebook/uni-calc/V09Absolutos";
import V10 from "@/components/lesson/notebook/uni-calc/V10Lagrange";
import {
  V01_DOUBTS, V02_DOUBTS, V03_DOUBTS, V04_DOUBTS, V05_DOUBTS, V06_DOUBTS, V07_DOUBTS, V08_DOUBTS, V09_DOUBTS, V10_DOUBTS,
} from "@/components/lesson/notebook/uni-calc/tema4-dudas";
import {
  checkV1, checkV2, checkV3, checkV4, checkV5, checkV7, checkV8, checkV9, checkV10,
  bordeV9, derivadaV7, direccionalV5, fV1, fV4, hessianoV8, limiteV2,
} from "@/components/lesson/notebook/uni-calc/tema4";
import { curvaNivel, proyeccion } from "@/components/lesson/notebook/uni-calc/superficie";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, dudas por hoja] */
const LESSONS = [
  ["cal4-01", V01, 5, V01_DOUBTS],
  ["cal4-02", V02, 5, V02_DOUBTS],
  ["cal4-03", V03, 5, V03_DOUBTS],
  ["cal4-04", V04, 5, V04_DOUBTS],
  ["cal4-05", V05, 5, V05_DOUBTS],
  ["cal4-06", V06, 4, V06_DOUBTS],
  ["cal4-07", V07, 5, V07_DOUBTS],
  ["cal4-08", V08, 5, V08_DOUBTS],
  ["cal4-09", V09, 5, V09_DOUBTS],
  ["cal4-10", V10, 5, V10_DOUBTS],
] as const;
/** Lecciones con reto, en su última hoja (la 6 no tiene: es de cálculo puro). */
const RETOS = LESSONS.filter(([id]) => id !== "cal4-06");

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};
const click = (name: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.click(screen.getByRole("button", { name }));
};

describe("University; Cálculo; Tema 4 Funciones de varias variables", () => {
  it("el tema 4 abre sus diez libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "calculo")!.topics.find((t) => t.slug === "tema-4")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("calculo", "tema-4", "lagrange")?.lesson.notebook).toBe("cal4-10");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , sheets, doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("superficies y curvas de nivel: la proyección y los cuadrados marchantes", () => {
    const p = proyeccion({ xMin: -1, xMax: 1, yMin: -1, yMax: 1, zMin: 0, zMax: 2 });
    const [cx, cy] = p.P(0, 0, 1);
    expect(cx).toBeCloseTo(240, 0);
    expect(cy).toBeCloseTo(168, 0);
    // Subir z sube en pantalla y lo de atrás queda más lejos.
    expect(p.P(0, 0, 2)[1]).toBeLessThan(p.P(0, 0, 0)[1]);
    expect(p.fondo(1, 1, 0)).toBeGreaterThan(p.fondo(-1, -1, 0));
    // La curva de nivel 4 de x² + y² es la circunferencia de radio 2: todos sus puntos a distancia 2.
    const d = curvaNivel(fV1, 4, { xMin: -3, xMax: 3, yMin: -3, yMax: 3 }, (x, y) => [x, y], 60);
    const pts = [...d.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)].map((m) => Math.hypot(Number(m[1]), Number(m[2])));
    expect(pts.length).toBeGreaterThan(40);
    for (const r of pts) expect(Math.abs(r - 2)).toBeLessThan(0.02);
  });

  it("cuentas de los retos", () => {
    expect(fV1(1, 2)).toBe(5);
    expect(limiteV2(1)).toBe(0);
    expect(limiteV2(0)).toBe(1);
    expect(fV4(-1, -1)).toBe(2.5);
    expect(direccionalV5(135)).toBeCloseTo(2 * Math.SQRT2, 9);
    expect(derivadaV7(-0.5)).toBe(0);
    expect(hessianoV8(2)).toBe(0);
    expect(bordeV9(180)).toBeCloseTo(6, 9);
  });

  it("la corrección de los retos", () => {
    expect(checkV1(5).ok).toBe(true);
    expect(checkV1(4.5).ok).toBe(false);
    expect(checkV2(1).ok).toBe(true);
    expect(checkV2(-1).ok).toBe(true);
    expect(checkV2(0.5).ok).toBe(false);
    expect(checkV3(4).ok).toBe(true);
    expect(checkV3(3.5).ok).toBe(false);
    expect(checkV4(2, 1).ok).toBe(true);
    expect(checkV4(2, 0).ok).toBe(false);
    expect(checkV5(135).ok).toBe(true);
    expect(checkV5(495).ok).toBe(true);
    expect(checkV5(315).ok).toBe(false);
    expect(checkV7(-0.5).ok).toBe(true);
    expect(checkV7(0).ok).toBe(false);
    expect(checkV8(2.5).ok).toBe(true);
    expect(checkV8(2).ok).toBe(false);
    expect(checkV8(3).ok).toBe(false);
    expect(checkV9(180).ok).toBe(true);
    expect(checkV9(0).ok).toBe(false);
    expect(checkV10(2).ok).toBe(true);
    expect(checkV10(2.5).ok).toBe(false);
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
        expect(container.innerHTML, `${id} hoja ${page + 1}`).not.toMatch(/NaN|undefined|Infinity/);
        cleanup();
      }
    }
  }, 120_000);

  it("ningún reto se aprueba sin tocar el dibujo, y se resuelven manipulándolo", () => {
    for (const [id, Lesson, sheets] of RETOS) {
      openAt(id, sheets - 1);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check(), id).toBe("false");
      cleanup();
      localStorage.clear();
    }

    const solve = (id: string, Lesson: () => React.ReactNode, act: () => void) => {
      openAt(id, 4);
      render(<Lesson />);
      act();
      expect(check(), id).toBe("true");
      cleanup();
      localStorage.clear();
    };
    solve("cal4-01", V01, () => press(/^Altura del plano/, "ArrowUp", 6));
    solve("cal4-02", V02, () => press(/^Pendiente de la recta: m/, "ArrowUp", 3));
    solve("cal4-03", V03, () => press(/^Pendiente de la recta/, "ArrowUp", 6));
    solve("cal4-04", V04, () => {
      click("Subir a", 4);
      click("Subir b", 2);
    });
    solve("cal4-05", V05, () => click("Girar a la izquierda", 9));
    solve("cal4-07", V07, () => press(/^Punto del camino/, "ArrowLeft", 6));
    solve("cal4-08", V08, () => click("Subir k", 3));
    solve("cal4-09", V09, () => click("Girar a la izquierda", 9));
    solve("cal4-10", V10, () => click("Subir c", 3));
  }, 120_000);
});
