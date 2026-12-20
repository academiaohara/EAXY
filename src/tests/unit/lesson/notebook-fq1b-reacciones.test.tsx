import { statSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L26, { checkFurnace, tally } from "@/components/lesson/notebook/fq1b/L26Ajuste";
import L27, { checkAmmonia, limiting, realNH3 } from "@/components/lesson/notebook/fq1b/L27Limitante";
import L28, { checkDilution, phOf } from "@/components/lesson/notebook/fq1b/L28Acidos";
import L29, { checkCell, emf } from "@/components/lesson/notebook/fq1b/L29Pila";
import L30, { atomEconomy, checkPlant, realKg } from "@/components/lesson/notebook/fq1b/L30Industria";
import { TEMA7_FQ1B_READY_SRCS } from "@/components/lesson/notebook/fq1b/tema7-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq1b-26", L26],
  ["fq1b-27", L27],
  ["fq1b-28", L28],
  ["fq1b-29", L29],
  ["fq1b-30", L30],
] as const;

const press = (el: HTMLElement, key: string, times = 1) => {
  for (let k = 0; k < times; k += 1) fireEvent.keyDown(el, { key });
};
const control = (name: RegExp) => screen.getByRole("button", { name });
const check = () => {
  fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
  return screen.getByRole("status").getAttribute("data-correct");
};

describe("Física y Química 1.º Bachillerato; 07 Reacciones químicas", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("ajuste-estequiometria-fb1")).toBe("fq1b-26");
    expect(notebookTopicForLesson("reactivo-limitante-rendimiento-fb1")).toBe("fq1b-27");
    expect(notebookTopicForLesson("acidos-bases-ph-fb1")).toBe("fq1b-28");
    expect(notebookTopicForLesson("oxidacion-reduccion-fb1")).toBe("fq1b-29");
    expect(notebookTopicForLesson("aplicaciones-industriales-ambientales-fb1")).toBe("fq1b-30");
  });

  it("cálculos del tema", () => {
    expect(tally([1, 3, 2, 3])).toEqual({ Fe: [2, 2], C: [3, 3], O: [6, 6] });
    expect(limiting(1)).toBe("H₂");
    expect(limiting(3)).toBe("ninguno");
    expect(limiting(5)).toBe("N₂");
    expect(realNH3(3)).toBeCloseTo(13.6);
    expect(realNH3(6)).toBeCloseTo(13.6);
    expect(phOf(10)).toBeCloseTo(1);
    expect(phOf(100)).toBeCloseTo(2);
    expect(emf(1, 3)).toBe(1.1);
    expect(emf(1, 4)).toBe(1.56);
    expect(realKg(70)).toBe(850);
    expect(atomEconomy(56, 100)).toBeCloseTo(56);
  });

  it("los retos del tema", () => {
    expect(checkFurnace([1, 3, 2, 3]).ok).toBe(true);
    expect(checkFurnace([2, 6, 4, 6]).message).toMatch(/simplificar/);
    expect(checkFurnace([1, 2, 2, 1]).message).toMatch(/C \(2 a la izquierda y 1/);
    expect(checkAmmonia(3).ok).toBe(true);
    expect(checkAmmonia(4).message).toMatch(/mínima/);
    expect(checkAmmonia(2).message).toMatch(/limitante/);
    expect(checkDilution(100).ok).toBe(true);
    expect(checkDilution(50).message).toMatch(/añade agua/);
    expect(checkCell(1, 4).ok).toBe(true);
    expect(checkCell(4, 1).message).toMatch(/no es espontánea/);
    expect(checkCell(1, 3).message).toMatch(/1,10 V/);
    expect(checkPlant(70).ok).toBe(true);
    expect(checkPlant(50).message).toMatch(/Faltan/);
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

  it("el alto horno, el amoníaco y la dilución se resuelven con el teclado", () => {
    openAt("fq1b-26", 2);
    render(<L26 />);
    press(control(/^CO: /), "ArrowRight", 3);
    press(control(/^CO: /), "ArrowLeft");
    press(control(/^Fe: /), "ArrowRight");
    press(control(/^CO₂: /), "ArrowRight", 2);
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-27", 2);
    render(<L27 />);
    press(control(/^H₂: /), "ArrowRight", 7);
    press(control(/^H₂: /), "ArrowLeft");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-28", 2);
    render(<L28 />);
    press(control(/^volumen: /), "ArrowRight", 10);
    press(control(/^volumen: /), "ArrowLeft");
    expect(check()).toBe("true");
  });

  it("la pila y la planta se resuelven con el teclado", () => {
    openAt("fq1b-29", 2);
    render(<L29 />);
    press(control(/^ánodo: /), "Enter", 3);
    press(control(/^cátodo: /), "Enter");
    expect(check()).toBe("true");
    cleanup();

    openAt("fq1b-30", 2);
    render(<L30 />);
    press(control(/^rendimiento: /), "ArrowRight", 15);
    press(control(/^rendimiento: /), "ArrowLeft");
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
    for (const src of Object.values(TEMA7_FQ1B_READY_SRCS)) {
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
