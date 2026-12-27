import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N01 from "@/components/lesson/notebook/uni-calc/N01Primitivas";
import N02 from "@/components/lesson/notebook/uni-calc/N02Cambio";
import N03 from "@/components/lesson/notebook/uni-calc/N03Partes";
import N04 from "@/components/lesson/notebook/uni-calc/N04Racionales";
import N05 from "@/components/lesson/notebook/uni-calc/N05Riemann";
import N06 from "@/components/lesson/notebook/uni-calc/N06Propiedades";
import N07 from "@/components/lesson/notebook/uni-calc/N07Fundamental";
import N08 from "@/components/lesson/notebook/uni-calc/N08Impropias";
import N09 from "@/components/lesson/notebook/uni-calc/N09Segunda";
import N10 from "@/components/lesson/notebook/uni-calc/N10Areas";
import N11 from "@/components/lesson/notebook/uni-calc/N11Volumenes";
import {
  N01_DOUBTS, N02_DOUBTS, N03_DOUBTS, N04_DOUBTS, N05_DOUBTS, N06_DOUBTS,
  N07_DOUBTS, N08_DOUBTS, N09_DOUBTS, N10_DOUBTS, N11_DOUBTS,
} from "@/components/lesson/notebook/uni-calc/tema2-dudas";
import {
  checkM1, checkM2, checkM4, checkM5, checkM6, checkM7, checkM8, checkM9, checkM10, checkM11,
  areaIzqM10, areaM8, areaM9, inferiorM5, integralM7, racionalM4, simplesM4, superiorM5, volumenM11,
} from "@/components/lesson/notebook/uni-calc/tema2";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto (o null), dudas por hoja] */
const LESSONS = [
  ["cal2-01", N01, 5, 4, N01_DOUBTS],
  ["cal2-02", N02, 5, 4, N02_DOUBTS],
  ["cal2-03", N03, 4, null, N03_DOUBTS],
  ["cal2-04", N04, 5, 4, N04_DOUBTS],
  ["cal2-05", N05, 5, 4, N05_DOUBTS],
  ["cal2-06", N06, 5, 4, N06_DOUBTS],
  ["cal2-07", N07, 5, 4, N07_DOUBTS],
  ["cal2-08", N08, 5, 4, N08_DOUBTS],
  ["cal2-09", N09, 5, 4, N09_DOUBTS],
  ["cal2-10", N10, 5, 4, N10_DOUBTS],
  ["cal2-11", N11, 5, 4, N11_DOUBTS],
] as const;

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

describe("University; Cálculo; Tema 2 La integral", () => {
  it("el tema 2 abre sus once libretas", () => {
    const tema = UNIVERSITY_SUBJECTS.find((s) => s.slug === "calculo")!.topics.find((t) => t.slug === "tema-2")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("calculo", "tema-2", "riemann")?.lesson.notebook).toBe("cal2-05");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cuentas de los retos", () => {
    for (const x of [-1.5, 0.3, 2.7]) expect(simplesM4(1, 2)(x)).toBeCloseTo(racionalM4(x), 9);
    for (const k of [3, 10, 11]) expect(superiorM5(k) - inferiorM5(k)).toBeCloseTo(1 / k, 9);
    expect(integralM7(2)).toBe(2);
    expect(areaM8(10)).toBeCloseTo(0.9, 9);
    expect(areaM9(0.04)).toBeCloseTo(1.6, 9);
    expect(areaIzqM10(0.5)).toBeCloseTo(1 / 12, 9);
    expect(volumenM11(3)).toBeCloseTo(12 * Math.PI, 9);
  });

  it("la corrección de los retos", () => {
    expect(checkM1(-3).ok).toBe(true);
    expect(checkM1(-2.5).ok).toBe(false);
    expect(checkM2(1.44).ok).toBe(true);
    expect(checkM2(1.2).ok).toBe(false);
    expect(checkM4(1, 2).ok).toBe(true);
    expect(checkM4(2, 1).ok).toBe(false);
    expect(checkM5(11).ok).toBe(true);
    expect(checkM5(10).ok).toBe(false);
    expect(checkM5(12).ok).toBe(false);
    expect(checkM6(3).ok).toBe(true);
    expect(checkM7(2).ok).toBe(true);
    expect(checkM7(4).ok).toBe(false);
    expect(checkM8(10).ok).toBe(true);
    expect(checkM9(0.04).ok).toBe(true);
    expect(checkM9(0.05).ok).toBe(false);
    expect(checkM10(0.5).ok).toBe(true);
    expect(checkM11(3).ok).toBe(true);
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
  }, 60_000);

  it("ningún reto se aprueba sin tocar el dibujo, y se resuelven manipulándolo", () => {
    for (const [id, Lesson, , reto] of LESSONS) {
      if (reto === null) continue;
      openAt(id, reto);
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
    solve("cal2-01", N01, () => press(/^Corte de la primitiva/, "ArrowDown", 8));
    solve("cal2-02", N02, () => press(/^Límite superior T/, "ArrowRight", 26));
    solve("cal2-04", N04, () => {
      click("Subir A", 2);
      click("Subir B", 1);
    });
    solve("cal2-05", N05, () => click("Más trozos", 8));
    solve("cal2-06", N06, () => press(/^Altura del rectángulo/, "ArrowDown", 12));
    solve("cal2-07", N07, () => press(/^Punto x sobre F/, "ArrowRight", 6));
    solve("cal2-08", N08, () => press(/^Límite superior t/, "ArrowRight", 16));
    solve("cal2-09", N09, () => press(/^Límite inferior ε/, "ArrowLeft", 46));
    solve("cal2-10", N10, () => press(/^Recta x = k/, "ArrowLeft", 6));
    solve("cal2-11", N11, () => press(/^Radio de la base/, "ArrowUp", 6));
  }, 60_000);
});
