import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L11, { checkSulfur, signed, sumH2SO4 } from "@/components/lesson/notebook/fq4/L11Oxidacion";
import L12, { checkOxide } from "@/components/lesson/notebook/fq4/L12Oxidos";
import L13, { checkHydride } from "@/components/lesson/notebook/fq4/L13Hidruros";
import L14, { checkSalt } from "@/components/lesson/notebook/fq4/L14SalesBinarias";
import L15, { checkHydroxide } from "@/components/lesson/notebook/fq4/L15Hidroxidos";
import L16, { checkOxisalt } from "@/components/lesson/notebook/fq4/L16Oxisales";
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

describe("Física y Química 4.º ESO · 04 Formulación y nomenclatura", () => {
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

  it("el banco de iones se maneja pulsando", () => {
    openAt("fq4-16", 2);
    render(<L16 />);
    fireEvent.click(screen.getByRole("button", { name: /^anión: fosfito/ }));
    const cations = () => screen.getByRole("button", { name: /(ion|iones) Ca²⁺/ });
    fireEvent.click(cations());
    fireEvent.keyDown(cations(), { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: /(ion|iones) PO₄³⁻/ }));
    expect(screen.getByText("Ca₃(PO₄)₂")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });
});
