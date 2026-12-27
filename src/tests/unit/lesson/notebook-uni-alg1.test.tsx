import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A01 from "@/components/lesson/notebook/uni-alg/A01Reales";
import A02 from "@/components/lesson/notebook/uni-alg/A02Binomica";
import A03 from "@/components/lesson/notebook/uni-alg/A03Polar";
import A04 from "@/components/lesson/notebook/uni-alg/A04Potencias";
import A05 from "@/components/lesson/notebook/uni-alg/A05Raices";
import A06 from "@/components/lesson/notebook/uni-alg/A06Condiciones";
import A07 from "@/components/lesson/notebook/uni-alg/A07Polinomios";
import {
  A01_DOUBTS, A02_DOUBTS, A03_DOUBTS, A04_DOUBTS, A05_DOUBTS, A06_DOUBTS, A07_DOUBTS,
} from "@/components/lesson/notebook/uni-alg/tema1-dudas";
import {
  binomica, checkR1, checkR2, checkR3, checkR4, checkR5, checkR6, checkR7, cociente, coeficientes, piLabel, potencia, producto,
} from "@/components/lesson/notebook/uni-alg/tema1";
import { principalK, vistaPlano } from "@/components/lesson/notebook/uni-alg/plano";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityCourseLabel, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto, dudas por hoja] */
const LESSONS = [
  ["alg1-01", A01, 5, 4, A01_DOUBTS],
  ["alg1-02", A02, 5, 4, A02_DOUBTS],
  ["alg1-03", A03, 5, 4, A03_DOUBTS],
  ["alg1-04", A04, 5, 4, A04_DOUBTS],
  ["alg1-05", A05, 5, 4, A05_DOUBTS],
  ["alg1-06", A06, 5, 4, A06_DOUBTS],
  ["alg1-07", A07, 5, 4, A07_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};

describe("University; Álgebra Lineal; Tema 1 Números reales y complejos", () => {
  it("el catálogo es de 1.º curso, con test, y el tema 1 abre sus siete libretas", () => {
    const subject = UNIVERSITY_SUBJECTS.find((s) => s.slug === "algebra-lineal")!;
    expect(universityCourseLabel(subject)).toBe("1.º curso");
    expect(subject.theoryExam).toBe("test");
    const tema = subject.topics.find((t) => t.slug === "tema-1")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("algebra-lineal", "tema-1", "raices-n-esimas")?.lesson.notebook).toBe("alg1-05");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cuentas con complejos", () => {
    expect(producto([1, 1], [3, 2])).toEqual([1, 5]);
    expect(cociente([1, -3], [6, 2])[0]).toBeCloseTo(0, 9);
    expect(cociente([1, -3], [6, 2])[1]).toBeCloseTo(-0.5, 9);
    const p = potencia([1, 1], 4);
    expect(p[0]).toBeCloseTo(-4, 9);
    expect(p[1]).toBeCloseTo(0, 9);
    expect(binomica([3, 2])).toBe("3 + 2i");
    expect(binomica([-1, -1])).toBe("−1 − i");
    expect(binomica([0, 2])).toBe("2i");
    expect(piLabel(-8)).toBe("−2π/3");
    expect(piLabel(12)).toBe("π");
    expect(principalK(16)).toBe(-8);
    expect(principalK(12)).toBe(12);
    expect(coeficientes([[-3, 0], [2, 1], [2, -1]]).map(([re, im]) => [Math.round(re), Math.round(im)])).toEqual([[1, 0], [-1, 0], [-7, 0], [15, 0]]);
    const v = vistaPlano(0, 0, 276);
    expect(v.xMax - v.xMin).toBeCloseTo(426, 9);
  });

  it("la corrección de los retos", () => {
    expect(checkR1(-2, 1).ok).toBe(true);
    expect(checkR1(1, -2).ok).toBe(true);
    expect(checkR1(-2, 2).ok).toBe(false);
    expect(checkR2([3, 2]).ok).toBe(true);
    expect(checkR2([2, 3]).ok).toBe(false);
    expect(checkR3(2, -8).ok).toBe(true);
    expect(checkR3(2, 16).ok).toBe(true);
    expect(checkR3(2, 8).ok).toBe(false);
    expect(checkR4(3).ok).toBe(true);
    expect(checkR4(-3).ok).toBe(false);
    for (const k of [2, 10, -6]) expect(checkR5(2, k).ok).toBe(true);
    expect(checkR5(2, 4).ok).toBe(false);
    expect(checkR5(1.5, 2).ok).toBe(false);
    expect(checkR6(6).ok).toBe(true);
    expect(checkR6(5.5).ok).toBe(false);
    expect(checkR7([2, -1]).ok).toBe(true);
    expect(checkR7([2, 1]).ok).toBe(false);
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
  }, 60_000);

  it("ningún reto se aprueba sin tocar el dibujo, y se resuelven manipulándolo", () => {
    for (const [id, Lesson, , reto] of LESSONS) {
      openAt(id, reto);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(check()).toBe("false");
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
    solve("alg1-01", A01, () => {
      press(/^Primera asa sobre la curva/, "ArrowLeft", 4);
      press(/^Segunda asa sobre la curva/, "ArrowLeft", 4);
    });
    solve("alg1-02", A02, () => {
      press(/^Punto w/, "ArrowRight", 2);
      press(/^Punto w/, "ArrowUp", 2);
    });
    solve("alg1-03", A03, () => {
      press(/^Punto z/, "ArrowUp", 2);
      press(/^Punto z/, "ArrowRight", 10);
    });
    solve("alg1-04", A04, () => press(/^Punto w en la circunferencia/, "ArrowLeft", 3));
    solve("alg1-05", A05, () => {
      press(/^Raíz w/, "ArrowUp", 2);
      press(/^Raíz w/, "ArrowLeft", 2);
    });
    solve("alg1-06", A06, () => press(/^Punto z₂/, "ArrowRight", 10));
    solve("alg1-07", A07, () => {
      press(/^Tercera raíz/, "ArrowRight", 2);
      press(/^Tercera raíz/, "ArrowDown", 3);
    });
  }, 60_000);
});
