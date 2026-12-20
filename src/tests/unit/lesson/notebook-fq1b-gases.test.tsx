import { statSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L21, { checkTank, pressureAt } from "@/components/lesson/notebook/fq1b/L21Leyes";
import L22, { checkPiston, pressure } from "@/components/lesson/notebook/fq1b/L22GasIdeal";
import L23, { checkMixture, fraction, partial } from "@/components/lesson/notebook/fq1b/L23Mezclas";
import L24, { checkAcid, hclMoles } from "@/components/lesson/notebook/fq1b/L24Concentracion";
import L25, { checkFreezing, freezingPoint } from "@/components/lesson/notebook/fq1b/L25Coligativas";
import { TEMA6_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema6-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-21", L21],
  ["fq1b-22", L22],
  ["fq1b-23", L23],
  ["fq1b-24", L24],
  ["fq1b-25", L25],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física y Química 1.º Bachillerato; 06 Gases y disoluciones", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("variables-leyes-gases-fb1")).toBe("fq1b-21");
    expect(notebookTopicForLesson("ecuacion-gases-ideales-fb1")).toBe("fq1b-22");
    expect(notebookTopicForLesson("mezclas-gases-presiones-parciales-fb1")).toBe("fq1b-23");
    expect(notebookTopicForLesson("concentracion-disoluciones-fb1")).toBe("fq1b-24");
    expect(notebookTopicForLesson("dilucion-propiedades-coligativas-fb1")).toBe("fq1b-25");
  });

  it("cálculos del tema", () => {
    expect(pressureAt(27)).toBeCloseTo(2);
    expect(pressureAt(87)).toBeCloseTo(2.4);
    expect(pressure(10)).toBeCloseTo(1.23);
    expect(partial(2)).toBe(1);
    expect(fraction(3, 5)).toBeCloseTo(0.6);
    expect(fraction(0, 0)).toBe(0);
    expect(hclMoles(50)).toBeCloseTo(0.6);
    expect(freezingPoint(360)).toBeCloseTo(-3.72);
  });

  it("los retos del tema", () => {
    expect(checkTank(87).ok).toBe(true);
    expect(checkTank(27).ok).toBe(false);
    expect(checkTank(60).message).toMatch(/Aún no llega/);
    expect(checkPiston(10).ok).toBe(true);
    expect(checkPiston(5).message).toMatch(/Demasiada presión/);
    expect(checkMixture(3, 2).ok).toBe(true);
    expect(checkMixture(0, 0).ok).toBe(false);
    expect(checkMixture(3, 3).message).toMatch(/1 atm/);
    expect(checkMixture(2, 2).message).toMatch(/0,6/);
    expect(checkAcid(50).ok).toBe(true);
    expect(checkAcid(40).message).toMatch(/Falta ácido/);
    expect(checkFreezing(360).ok).toBe(true);
    expect(checkFreezing(180).message).toMatch(/demasiado pronto/);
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

  it("los dos gases se resuelven con el teclado", () => {
    openAt("fq1b-21", 2);
    render(<L21 />);
    press(control(/^temperatura: /), "ArrowRight", 21);
    press(control(/^temperatura: /), "ArrowLeft");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-22", 2);
    render(<L22 />);
    press(control(/^volumen: /), "ArrowRight", 17);
    press(control(/^volumen: /), "ArrowLeft");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-23", 2);
    render(<L23 />);
    press(control(/^moles de N₂: /), "ArrowRight", 3);
    press(control(/^moles de O₂: /), "ArrowRight", 3);
    press(control(/^moles de O₂: /), "ArrowLeft");
    expect(check()).toBe("true");
  });

  it("las dos disoluciones se resuelven con el teclado", () => {
    openAt("fq1b-24", 2);
    render(<L24 />);
    press(control(/^ácido: /), "ArrowRight", 11);
    press(control(/^ácido: /), "ArrowLeft");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-25", 2);
    render(<L25 />);
    press(control(/^glucosa: /), "ArrowRight", 19);
    press(control(/^glucosa: /), "ArrowLeft");
    expect(check()).toBe("true");
  });

  it("sin cuadros de texto en la página de reto", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("los PNG reutilizados existen en public y pesan menos de 150 KB", () => {
    for (const src of Object.values(TEMA6_FQ1B_READY_SRCS)) {
      const abs = join(process.cwd(), "public", src.replace(/^\//, ""));
      const stat = statSync(abs);
      expect(stat.isFile()).toBe(true);
      expect(stat.size).toBeGreaterThan(0);
      expect(stat.size).toBeLessThan(150 * 1024);
    }
  });

  it("geometría SVG libre de NaN e Infinity en todas las hojas", () => {
    const attrs = ["d", "x1", "y1", "x2", "y2", "points"] as const;
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (const el of Array.from(container.querySelectorAll("svg *"))) {
          for (const attr of attrs) {
            const v = el.getAttribute(attr);
            if (v !== null) expect(v).not.toMatch(/NaN|Infinity/);
          }
        }
        cleanup();
      }
    }
  });
});
