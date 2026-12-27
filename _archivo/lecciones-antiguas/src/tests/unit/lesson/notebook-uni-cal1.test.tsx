import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01 from "@/components/lesson/notebook/uni-calc/L01Numeros";
import L02 from "@/components/lesson/notebook/uni-calc/L02Funciones";
import L03 from "@/components/lesson/notebook/uni-calc/L03Elementales";
import L04 from "@/components/lesson/notebook/uni-calc/L04Limite";
import L05 from "@/components/lesson/notebook/uni-calc/L05Infinitesimos";
import L06 from "@/components/lesson/notebook/uni-calc/L06Continuidad";
import L07 from "@/components/lesson/notebook/uni-calc/L07Derivada";
import L08 from "@/components/lesson/notebook/uni-calc/L08Reglas";
import L09 from "@/components/lesson/notebook/uni-calc/L09ValorMedio";
import L10 from "@/components/lesson/notebook/uni-calc/L10Taylor";
import L11 from "@/components/lesson/notebook/uni-calc/L11Extremos";
import L12 from "@/components/lesson/notebook/uni-calc/L12Representacion";
import {
  L01_DOUBTS, L02_DOUBTS, L03_DOUBTS, L04_DOUBTS, L05_DOUBTS, L06_DOUBTS,
  L07_DOUBTS, L08_DOUBTS, L09_DOUBTS, L10_DOUBTS, L11_DOUBTS, L12_DOUBTS,
} from "@/components/lesson/notebook/uni-calc/tema1-dudas";
import {
  checkL1, checkL2, checkL3, checkL4, checkL5, checkL6, checkL7, checkL8, checkL9, checkL10, checkL11, checkL12,
  cLagrange, cotaL10, deltaMax, inversaL8, resistencia,
} from "@/components/lesson/notebook/uni-calc/tema1";
import { trazado, ejes, alturasRiemann, polinomio } from "@/components/lesson/notebook/uni-calc/grafica";
import { LESSON_NOTEBOOKS } from "@/components/lesson/notebook/registry";
import { UNIVERSITY_SUBJECTS, universityCourseLabel, universityLesson } from "@/content/university/catalog";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

/** [id, lección, número de hojas, hoja del reto, dudas por hoja] */
const LESSONS = [
  ["cal1-01", L01, 5, 4, L01_DOUBTS],
  ["cal1-02", L02, 5, 4, L02_DOUBTS],
  ["cal1-03", L03, 5, 4, L03_DOUBTS],
  ["cal1-04", L04, 5, 4, L04_DOUBTS],
  ["cal1-05", L05, 5, 4, L05_DOUBTS],
  ["cal1-06", L06, 5, 4, L06_DOUBTS],
  ["cal1-07", L07, 5, 4, L07_DOUBTS],
  ["cal1-08", L08, 5, 4, L08_DOUBTS],
  ["cal1-09", L09, 5, 4, L09_DOUBTS],
  ["cal1-10", L10, 5, 4, L10_DOUBTS],
  ["cal1-11", L11, 5, 4, L11_DOUBTS],
  ["cal1-12", L12, 5, 4, L12_DOUBTS],
] as const;

const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};
const press = (name: RegExp, key: string, times: number) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(screen.getByRole("button", { name }), { key });
};

describe("University; Cálculo; Tema 1 Funciones de una variable", () => {
  it("el catálogo es de 1.º curso, con test, y el tema 1 abre sus doce libretas", () => {
    const subject = UNIVERSITY_SUBJECTS.find((s) => s.slug === "calculo")!;
    expect(universityCourseLabel(subject)).toBe("1.º curso");
    expect(subject.theoryExam).toBe("test");
    const tema = subject.topics.find((t) => t.slug === "tema-1")!;
    expect(tema.lessons.map((l) => l.notebook)).toEqual(LESSONS.map(([id]) => id));
    for (const [id] of LESSONS) expect(LESSON_NOTEBOOKS).toContain(id);
    expect(universityLesson("calculo", "tema-1", "taylor")?.lesson.notebook).toBe("cal1-10");
  });

  it("cada hoja tiene su lista de dudas, con ids únicos", () => {
    for (const [, , sheets, , doubts] of LESSONS) expect(doubts).toHaveLength(sheets);
    const ids = LESSONS.flatMap(([id, , , , doubts]) => doubts.flat().map((d) => `${id}:${d.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("el graficador corta el trazo en las asíntotas y calcula Riemann y polinomios", () => {
    const e = ejes({ xMin: -2, xMax: 2, yMin: -5, yMax: 5 });
    const d = trazado(e, (x) => 1 / x);
    expect(d.match(/M/g)!.length).toBeGreaterThanOrEqual(2);
    expect(trazado(e, Math.sqrt)).not.toMatch(/NaN/);
    expect(alturasRiemann((x) => x, 0, 1, 4, "izquierda")).toEqual([0, 0.25, 0.5, 0.75]);
    expect(polinomio([1, 2, 3], 1)(2)).toBe(6);
  });

  it("cuentas de los retos", () => {
    expect(deltaMax).toBeCloseTo(Math.sqrt(1.5) - 1, 9);
    expect(cLagrange ** 2 * 3).toBeCloseTo(4, 9);
    expect(inversaL8(2)).toBeCloseTo(1, 9);
    expect(cotaL10(6)).toBeLessThan(0.001);
    expect(cotaL10(5)).toBeGreaterThan(0.001);
    expect(resistencia(8)).toBeGreaterThan(resistencia(7.5));
    expect(resistencia(8)).toBeGreaterThan(resistencia(8.5));
  });

  it("la corrección de los retos", () => {
    expect(checkL1(1).ok).toBe(true);
    expect(checkL1(1.1).ok).toBe(false);
    expect(checkL2(1).ok).toBe(true);
    expect(checkL2(0.5).ok).toBe(false);
    expect(checkL3(0).ok).toBe(true);
    expect(checkL3(12).ok).toBe(false);
    expect(checkL3(-12).ok).toBe(false);
    expect(checkL4(0.2).ok).toBe(true);
    expect(checkL4(0.25).ok).toBe(false);
    expect(checkL5(0.5).ok).toBe(true);
    expect(checkL6(0.5).ok).toBe(true);
    expect(checkL7(1, 3).ok).toBe(true);
    expect(checkL7(1, 2).ok).toBe(false);
    expect(checkL8(1.5).ok).toBe(true);
    expect(checkL9(1.15).ok).toBe(true);
    expect(checkL9(1.2).ok).toBe(false);
    expect(checkL10(6).ok).toBe(true);
    expect(checkL10(7).ok).toBe(false);
    expect(checkL11(8).ok).toBe(true);
    expect(checkL12(-3, 7).ok).toBe(true);
    expect(checkL12(-2, 8).ok).toBe(false);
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
    solve("cal1-01", L01, () => press(/^Extremo derecho del entorno/, "ArrowRight", 6));
    solve("cal1-02", L02, () => press(/^Extremo izquierdo del tramo/, "ArrowRight", 6));
    solve("cal1-03", L03, () => press(/^Comienzo de la ventana/, "ArrowRight", 6));
    solve("cal1-04", L04, () => press(/^Extremo derecho del entorno/, "ArrowLeft", 6));
    solve("cal1-05", L05, () => press(/^Altura de la parábola/, "ArrowDown", 10));
    solve("cal1-06", L06, () => press(/^Altura del trozo derecho/, "ArrowDown", 9));
    solve("cal1-07", L07, () => {
      press(/^Altura de la recta en x = 1/, "ArrowDown", 2);
      press(/^Altura de la recta en x = 2/, "ArrowUp", 2);
    });
    solve("cal1-08", L08, () => press(/^Altura de la recta en x = 4/, "ArrowDown", 20));
    solve("cal1-09", L09, () => press(/^Punto c sobre la curva/, "ArrowRight", 65));
    solve("cal1-10", L10, () => {
      for (let k = 0; k < 4; k += 1) fireEvent.click(screen.getByRole("button", { name: "Subir el grado" }));
    });
    solve("cal1-11", L11, () => press(/^Esquina de la viga/, "ArrowLeft", 6));
    solve("cal1-12", L12, () => {
      press(/^Punto de la recta en x = −4/, "ArrowDown", 6);
      press(/^Punto de la recta en x = 6/, "ArrowUp", 8);
    });
  }, 60_000);
});
