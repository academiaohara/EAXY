import { statSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L17, { checkMethane, hAtoms, sci } from "@/components/lesson/notebook/fq1b/L17Mol";
import L18, { FE_FRACTION, checkHematite, ironIn } from "@/components/lesson/notebook/fq1b/L18Composicion";
import L19, { checkFormula, hydrocarbon, molarMass, percentC } from "@/components/lesson/notebook/fq1b/L19Empirica";
import L20, { checkLimestone, limeFrom } from "@/components/lesson/notebook/fq1b/L20Estequiometria";
import { TEMA5_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema5-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-17", L17],
  ["fq1b-18", L18],
  ["fq1b-19", L19],
  ["fq1b-20", L20],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física y Química 1.º Bachillerato; 05 Cantidad de sustancia", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("mol-masa-molar-avogadro-fb1")).toBe("fq1b-17");
    expect(notebookTopicForLesson("composicion-centesimal-fb1")).toBe("fq1b-18");
    expect(notebookTopicForLesson("formula-empirica-molecular-fb1")).toBe("fq1b-19");
    expect(notebookTopicForLesson("estequiometria-de-partida-fb1")).toBe("fq1b-20");
  });

  it("cálculos del tema", () => {
    expect(sci(6.022e23)).toBe("≈ 6,02 · 10²³");
    expect(sci(2e24)).toBe("= 2 · 10²⁴");
    expect(hAtoms(16)).toBeCloseTo(2.4088e24, -20);
    expect(FE_FRACTION).toBeCloseTo(0.7);
    expect(ironIn(100)).toBeCloseTo(70);
    expect(molarMass(4, 8)).toBe(56);
    expect(percentC(1, 2)).toBeCloseTo(85.71, 2);
    expect(hydrocarbon(4, 8)).toBe("C₄H₈");
    expect(hydrocarbon(1, 4)).toBe("CH₄");
    expect(limeFrom(125)).toBeCloseTo(56);
  });

  it("los retos del tema", () => {
    expect(checkMethane(16).ok).toBe(true);
    expect(checkMethane(0).ok).toBe(false);
    expect(checkMethane(8).message).toMatch(/te faltan/);
    expect(checkMethane(32).message).toMatch(/te sobran/);
    expect(checkHematite(100).ok).toBe(true);
    expect(checkHematite(50).message).toMatch(/Falta mineral/);
    expect(checkFormula(4, 8).ok).toBe(true);
    expect(checkFormula(4, 10).message).toMatch(/1 : 2/);
    expect(checkFormula(2, 4).message).toMatch(/M = 28/);
    expect(checkLimestone(125).ok).toBe(true);
    expect(checkLimestone(100).message).toMatch(/Falta caliza/);
    expect(checkLimestone(150).message).toMatch(/Sobra caliza/);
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

  it("el metano y la hematita se pesan con el teclado", () => {
    openAt("fq1b-17", 2);
    render(<L17 />);
    press(control(/^metano: /), "ArrowRight", 17);
    press(control(/^metano: /), "ArrowLeft");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-18", 2);
    render(<L18 />);
    press(control(/^hematita: /), "ArrowRight", 21);
    press(control(/^hematita: /), "ArrowLeft");
    expect(check()).toBe("true");
  });

  it("el hidrocarburo y el horno de cal se resuelven con el teclado", () => {
    openAt("fq1b-19", 2);
    render(<L19 />);
    press(control(/^carbonos: /), "ArrowRight", 4);
    press(control(/^carbonos: /), "ArrowLeft");
    press(control(/^hidrógenos: /), "ArrowRight", 8);
    press(control(/^hidrógenos: /), "ArrowLeft");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-20", 2);
    render(<L20 />);
    press(control(/^caliza: /), "ArrowRight", 26);
    press(control(/^caliza: /), "ArrowLeft");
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
    for (const src of Object.values(TEMA5_FQ1B_READY_SRCS)) {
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
