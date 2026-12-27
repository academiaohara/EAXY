import type React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L24, { checkEquilibrium, quotient } from "@/components/lesson/notebook/qui2b/L24Kc";
import L25, { checkGasMoles, kp, sci } from "@/components/lesson/notebook/qui2b/L25Kp";
import L26, { checkAlpha, quotient as q26 } from "@/components/lesson/notebook/qui2b/L26Disociacion";
import L27, { checkHaber } from "@/components/lesson/notebook/qui2b/L27LeChatelier";
import L28, { checkCommonIon, solubility } from "@/components/lesson/notebook/qui2b/L28Ks";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { getInteractiveLessonContext } from "@/content";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["qui2b-24", L24],
  ["qui2b-25", L25],
  ["qui2b-26", L26],
  ["qui2b-27", L27],
  ["qui2b-28", L28],
] as const;

const SLUGS = ["constante-equilibrio-q2b", "kp-kc-q2b", "grado-disociacion-q2b", "le-chatelier-q2b", "solubilidad-ks-q2b"];

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Química 2.º Bachillerato; 6 Equilibrio químico", () => {
  it("las cinco lecciones están en el curso y abren su libreta", () => {
    SLUGS.forEach((slug, i) => {
      expect(notebookTopicForLesson(slug)).toBe(LESSONS[i][0]);
      const context = getInteractiveLessonContext(slug);
      expect(context?.course.slug).toBe("quimica-2-bachillerato");
      expect(context?.module.slug).toBe("equilibrio-quimico");
    });
  });

  it("cálculos y retos del tema", () => {
    expect(quotient(0.8)).toBeCloseTo(64, 6);
    expect(checkEquilibrium(0.8).ok).toBe(true);
    expect(checkEquilibrium(0.5).message).toMatch(/derecha/);
    expect(kp(1)).toBeCloseTo(1.886, 3);
    expect(sci(4.2e-8)).toBe("4,2·10⁻⁸");
    expect(checkGasMoles(1, 2).ok).toBe(true);
    expect(checkGasMoles(2, 2).message).toMatch(/sólido/);
    expect(q26(0.5)).toBeCloseTo(0.04, 9);
    expect(checkAlpha(0.5).ok).toBe(true);
    expect(checkHaber(false, true, false).ok).toBe(true);
    expect(checkHaber(true, true, false).message).toMatch(/calor/);
    expect(checkHaber(false, false, true).message).toMatch(/moles de gas/);
    expect(solubility(0)).toBeCloseTo(1.34e-5, 7);
    expect(solubility(1e-4)).toBeGreaterThan(1e-6);
    expect(solubility(1e-3)).toBeLessThan(1e-6);
    expect(checkCommonIon(-3).ok).toBe(true);
    expect(checkCommonIon(-2).message).toMatch(/menor/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        render(<Lesson />);
        const heading = screen.getByRole("heading", { level: 2 }).textContent ?? "";
        expect(screen.getByRole("button", { name: new RegExp(`^Hoja ${page + 1}: `) })).toHaveAccessibleName(`Hoja ${page + 1}: ${heading}`);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });

  it("ningún reto se aprueba sin mover el dibujo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(check()).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("los retos se resuelven con el teclado", () => {
    const run = (id: string, Lesson: () => React.ReactElement, act: () => void) => {
      openAt(id, 2);
      render(<Lesson />);
      act();
      expect(check()).toBe("true");
      cleanup();
      localStorage.clear();
    };
    run("qui2b-24", L24, () => press(control(/^x: /), "ArrowRight", 12));
    run("qui2b-25", L25, () => {
      press(control(/^izquierda: /), "ArrowRight", 1);
      press(control(/^derecha: /), "ArrowRight", 2);
    });
    run("qui2b-26", L26, () => press(control(/^α: /), "ArrowRight", 8));
    run("qui2b-27", L27, () => {
      press(control(/^temperatura: /), "Enter");
      press(control(/^presión: /), "Enter");
    });
    run("qui2b-28", L28, () => press(control(/^log \[NaCl\]: /), "ArrowRight", 3));
  });
});
