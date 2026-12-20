import { statSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L13, { checkChromium, sumDichromate } from "@/components/lesson/notebook/fq1b/L13Oxidacion";
import L14, { acidFormula, checkPerchloric, chlorineAcid, chlorineOx } from "@/components/lesson/notebook/fq1b/L14Oxoacidos";
import L15, { checkBicarbonate } from "@/components/lesson/notebook/fq1b/L15Oxisales";
import L16, { checkSystematic } from "@/components/lesson/notebook/fq1b/L16Nomenclaturas";
import { TEMA4_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema4-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-13", L13],
  ["fq1b-14", L14],
  ["fq1b-15", L15],
  ["fq1b-16", L16],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física y Química 1.º Bachillerato; 04 Formulación inorgánica", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("numeros-oxidacion-binarios-fb1")).toBe("fq1b-13");
    expect(notebookTopicForLesson("hidroxidos-oxoacidos-fb1")).toBe("fq1b-14");
    expect(notebookTopicForLesson("oxisales-fb1")).toBe("fq1b-15");
    expect(notebookTopicForLesson("nomenclaturas-composicion-stock-fb1")).toBe("fq1b-16");
  });

  it("cálculos del tema", () => {
    expect(sumDichromate(6)).toBe(0);
    expect(chlorineOx(1, 4)).toBe(7);
    expect(chlorineOx(1, 1)).toBe(1);
    expect(chlorineAcid(5)).toBe("ácido clórico");
    expect(acidFormula(1, 4)).toBe("HClO₄");
  });

  it("los retos del tema", () => {
    expect(checkChromium(6).ok).toBe(true);
    expect(checkChromium(3).message).toMatch(/= −6/);
    expect(checkPerchloric(1, 4).ok).toBe(true);
    expect(checkPerchloric(1, 3).message).toMatch(/ácido clórico/);
    expect(checkPerchloric(2, 4).message).toMatch(/un solo hidrógeno/);
    expect(checkPerchloric(1, 5).message).toMatch(/máximo es \+7/);
    expect(checkBicarbonate({ ci: 1, ai: 1, nc: 1, na: 2 }).ok).toBe(true);
    expect(checkBicarbonate({ ci: 1, ai: 0, nc: 1, na: 1 }).message).toMatch(/hidrogeno-/);
    expect(checkBicarbonate({ ci: 1, ai: 1, nc: 1, na: 1 }).message).toMatch(/neutro/);
    expect(checkSystematic({ ci: 1, ai: 1, nc: 2, na: 3 }).ok).toBe(true);
    expect(checkSystematic({ ci: 0, ai: 1, nc: 1, na: 1 }).message).toMatch(/hierro\(III\)/);
    expect(checkSystematic({ ci: 1, ai: 0, nc: 2, na: 3 }).message).toMatch(/Tetraoxido/);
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

  it("el cromo y el ácido perclórico se resuelven con el teclado", () => {
    openAt("fq1b-13", 2);
    render(<L13 />);
    press(control(/^Asignar .6 a ambos cromos/), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-14", 2);
    render(<L14 />);
    press(control(/^Añadir oxígeno/), "Enter", 4);
    press(control(/^Retirar oxígeno 5/), "Enter");
    expect(check()).toBe("true");
  });

  it("las dos sales se formulan con el teclado", () => {
    openAt("fq1b-15", 2);
    render(<L15 />);
    press(control(/^catión: /), "Enter");
    press(control(/^anión: /), "Enter");
    press(control(/(ion|iones) HCO₃/), "Enter", 2);
    press(control(/^Retirar anión/), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-16", 2);
    render(<L16 />);
    press(control(/^catión: /), "Enter");
    press(control(/^anión: /), "Enter");
    press(control(/(ion|iones) Fe³⁺/), "Enter");
    for (let k = 0; k < 2; k += 1) press(control(/(ion|iones) SO₄²⁻/), "Enter");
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
    for (const src of Object.values(TEMA4_FQ1B_READY_SRCS)) {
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
