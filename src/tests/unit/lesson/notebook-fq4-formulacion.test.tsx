import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L11, { checkSulfur, signed, sumH2SO4 } from "@/components/lesson/notebook/fq4/L11Oxidacion";
import L12, { checkOxide } from "@/components/lesson/notebook/fq4/L12Oxidos";
import L13, { checkHydride } from "@/components/lesson/notebook/fq4/L13Hidruros";
import L14, { checkSalt } from "@/components/lesson/notebook/fq4/L14SalesBinarias";
import L15, { checkHydroxide } from "@/components/lesson/notebook/fq4/L15Hidroxidos";
import L16, { checkOxisalt } from "@/components/lesson/notebook/fq4/L16Oxisales";
import { TEMA4_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema4-sketches";
import { benchStatus, formulaOf, ionLabel, type Ion } from "@/components/lesson/notebook/fq4/formula";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-11", L11],
  ["fq4-12", L12],
  ["fq4-13", L13],
  ["fq4-14", L14],
  ["fq4-15", L15],
  ["fq4-16", L16],
] as const;

const Ca: Ion = { sym: "Ca", q: 2, name: "calcio" };
const PO4: Ion = { sym: "PO₄", q: -3, name: "fosfato", poly: true };
const OH: Ion = { sym: "OH", q: -1, name: "hidróxido", poly: true };
const Fe3: Ion = { sym: "Fe", q: 3, name: "hierro(III)" };

describe("Física y Química 4.º ESO; 04 Formulación y nomenclatura", () => {
  it("las seis lecciones del tema abren su libreta", () => {
    const slugs = ["numeros-oxidacion", "oxidos", "hidruros-hidracidos", "sales-binarias", "hidroxidos-oxoacidos", "oxisales"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-${11 + i}`));
  });

  it("cálculos del tema", () => {
    expect(sumH2SO4(6)).toBe(0);
    expect(signed(-2)).toBe("−2");
    expect(ionLabel(PO4)).toBe("PO₄³⁻");
    expect(ionLabel(OH)).toBe("OH⁻");
    expect(formulaOf(Ca, PO4, 3, 2)).toBe("Ca₃(PO₄)₂");
    expect(formulaOf(Fe3, OH, 1, 3)).toBe("Fe(OH)₃");
    expect(formulaOf(Ca, OH, 1, 1)).toBe("CaOH");
    expect(benchStatus(Ca, PO4, 3, 2)).toEqual({ total: 0, neutral: true, minimal: true });
    expect(benchStatus(Ca, PO4, 6, 4).minimal).toBe(false);
  });

  it("los retos del tema", () => {
    expect(checkSulfur(6).ok).toBe(true);
    expect(checkSulfur(4).message).toMatch(/\+4.*= −2/);
    expect(checkOxide({ ci: 1, ai: 0, nc: 2, na: 3 }).ok).toBe(true);
    expect(checkOxide({ ci: 0, ai: 0, nc: 1, na: 1 }).message).toMatch(/número romano/);
    expect(checkOxide({ ci: 1, ai: 0, nc: 1, na: 1 }).message).toMatch(/cargas \+3 y −2/);
    expect(checkOxide({ ci: 1, ai: 0, nc: 4, na: 6 }).ok).toBe(false);
    expect(checkHydride({ ci: 0, ai: 1, nc: 1, na: 3 }).ok).toBe(true);
    expect(checkHydride({ ci: 0, ai: 0, nc: 1, na: 3 }).message).toMatch(/H⁻/);
    expect(checkSalt({ ci: 0, ai: 1, nc: 3, na: 2 }).ok).toBe(true);
    expect(checkSalt({ ci: 0, ai: 0, nc: 1, na: 2 }).message).toMatch(/Nitruro/i);
    expect(checkHydroxide({ ci: 1, ai: 1, nc: 1, na: 3 }).ok).toBe(true);
    expect(checkHydroxide({ ci: 1, ai: 0, nc: 2, na: 3 }).message).toMatch(/OH⁻/);
    expect(checkOxisalt({ ci: 0, ai: 1, nc: 3, na: 2 }).ok).toBe(true);
    expect(checkOxisalt({ ci: 0, ai: 0, nc: 3, na: 2 }).message).toMatch(/-ato/);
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
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });

  it("permite construir, corregir y recuperar las cinco fórmulas", () => {
    const steps = [
      ["Ajustar azufre +2", "Ajustar azufre +2", "Ajustar azufre +2"],
      ["Elegir hierro(III)", "Añadir hierro(III)", "Añadir óxido", "Añadir óxido"],
      ["Elegir hidruro", "Añadir hidruro", "Añadir hidruro"],
      ["Elegir nitruro", "Añadir magnesio", "Añadir magnesio", "Añadir nitruro"],
      ["Elegir hierro(III)", "Elegir hidróxido", "Añadir hidróxido", "Añadir hidróxido"],
    ];
    const undo = ["Ajustar azufre −1", "Retirar óxido 1", "Retirar hidruro 1", "Retirar magnesio 1", "Retirar hidróxido 1"];
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    LESSONS.slice(0, 5).forEach(([id, Lesson], i) => {
      openAt(id, 2);
      render(<Lesson />);
      steps[i].forEach(click);
      click("Comprobar construcción");
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
      cleanup();
      openAt(id, 2);
      render(<Lesson />);
      click(undo[i]);
      click("Comprobar construcción");
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    });
  });

  it("el banco de iones se maneja pulsando", () => {
    openAt("fq4-16", 2);
    render(<L16 />);
    fireEvent.click(screen.getByRole("button", { name: "Elegir fosfato" }));
    const cations = () => screen.getByRole("button", { name: "Añadir calcio" });
    fireEvent.click(cations());
    fireEvent.keyDown(cations(), { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Añadir fosfato" }));
    expect(screen.getByRole("img", { name: "Ca₃(PO₄)₂" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("los retos no usan cuadros de texto para teclear respuestas", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("los PNG reutilizados existen en public/ y pesan menos de 150 KB", () => {
    for (const src of TEMA4_FQ4_READY_SRCS) {
      const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(filePath), `Falta el PNG ${src}`).toBe(true);
      const { size } = fs.statSync(filePath);
      expect(size).toBeGreaterThan(0);
      expect(size).toBeLessThan(150 * 1024);
    }
  });

  it("las geometrías SVG de todas las hojas carecen de NaN o Infinity", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (let k = 0; k < 6; k += 1) {
          for (const el of container.querySelectorAll("path, line, polygon, polyline")) {
            for (const attr of ["d", "x1", "y1", "x2", "y2", "points"]) {
              const v = el.getAttribute(attr);
              if (v !== null) {
                expect(v).not.toMatch(/NaN|Infinity/);
              }
            }
          }
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
        }
        cleanup();
      }
    }
  });
});
