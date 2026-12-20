import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L10, { checkMolecule, sulfuric } from "@/components/lesson/notebook/fq3/L10Sustancias";
import L11, { checkNeutral, totalCharge } from "@/components/lesson/notebook/fq3/L11Ionico";
import L12, { checkCO2 } from "@/components/lesson/notebook/fq3/L12Covalente";
import L13, { checkMelt, conducts } from "@/components/lesson/notebook/fq3/L13Metalico";
import L14, { checkMoles, M_WATER, molecularMass, molecules } from "@/components/lesson/notebook/fq3/L14Mol";
import L15, { checkName, oxideName } from "@/components/lesson/notebook/fq3/L15Nomenclatura";
import { formula } from "@/components/lesson/notebook/fq3/ciencia";
import { TEMA3_READY_SKETCH_SRCS, TEMA3_SKETCH_SRCS } from "@/components/lesson/notebook/fq3/tema3-sketches";
import { EMPTY_MOLECULE, addAtom, addBond } from "@/components/lesson/notebook/interactivos/Moleculas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq3-10", L10],
  ["fq3-11", L11],
  ["fq3-12", L12],
  ["fq3-13", L13],
  ["fq3-14", L14],
  ["fq3-15", L15],
] as const;

describe("Física y Química 3.º ESO; 03 Elementos y compuestos químicos", () => {
  it("las seis lecciones del tema abren su libreta", () => {
    const slugs = ["elementos-sustancias", "enlace-ionico", "enlace-covalente", "propiedades-enlace-metalico", "formulas-masa-molecular-mol", "nomenclatura-compuestos"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq3`)).toBe(`fq3-${10 + i}`));
  });

  it("cálculos del tema", () => {
    expect(formula([["Al", 2], ["S", 3]])).toBe("Al₂S₃");
    expect(formula([["H", 0], ["O", 1]])).toBe("O");
    expect(sulfuric(2, 1, 4)).toBe("H₂SO₄");
    expect(totalCharge(2, 3)).toBe(0);
    expect(totalCharge(1, 1)).toBe(1);
    expect(conducts(800)).toBe(false);
    expect(conducts(900)).toBe(true);
    expect(M_WATER).toBe(18);
    expect(molecularMass([["C", 1], ["O", 2]])).toBe(44);
    expect(molecularMass([["N", 1], ["H", 3]])).toBe(17);
    expect(molecules(1.5)).toBe("9,03 · 10²³");
    expect(molecules(4)).toBe("2,41 · 10²⁴");
    expect(oxideName(1, 1)).toBe("monóxido de nitrógeno");
    expect(oxideName(1, 2)).toBe("dióxido de nitrógeno");
    expect(oxideName(2, 5)).toBe("pentaóxido de dinitrógeno");
  });

  it("los retos del tema", () => {
    expect(checkMolecule(2, 1, 4).ok).toBe(true);
    expect(checkMolecule(1, 1, 1).message).toMatch(/HSO.*hidrógeno y oxígeno/);
    expect(checkNeutral(2, 3).ok).toBe(true);
    expect(checkNeutral(1, 1).message).toMatch(/= \+1/);
    expect(checkNeutral(4, 6).message).toMatch(/proporción mínima/);
    expect(checkNeutral(0, 2).message).toMatch(/al menos un ion/);
    const base = addAtom(addAtom(addAtom(EMPTY_MOLECULE, "C"), "O"), "O");
    const bonds = (l: number, r: number) => {
      let m = base;
      for (let i = 0; i < l; i += 1) m = addBond(m, "C1", "O1");
      for (let i = 0; i < r; i += 1) m = addBond(m, "C1", "O2");
      return m;
    };
    expect(checkCO2(bonds(2, 2)).ok).toBe(true);
    expect(checkCO2(EMPTY_MOLECULE).message).toMatch(/vacía/);
    expect(checkCO2(addAtom(base, "H")).message).toMatch(/CH₂O|CHO₂|hay /);
    expect(checkCO2(bonds(2, 0)).message).toMatch(/una sola molécula/);
    expect(checkCO2(bonds(1, 1)).message).toBe("Al C le faltan 2 enlaces. Al O le falta 1 enlace.");
    expect(checkCO2(bonds(1, 3)).message).toMatch(/Al O le falta 1 enlace.*Al O le sobran enlaces: tiene 3 enlaces/);
    expect(checkMelt(900).ok).toBe(true);
    expect(checkMelt(800).message).toMatch(/sigue sólido/);
    expect(checkMoles(27).ok).toBe(true);
    expect(checkMoles(18).message).toMatch(/= 1 mol/);
    expect(checkName(2, 5).ok).toBe(true);
    expect(checkName(1, 2).message).toMatch(/NO₂.*dióxido de nitrógeno/);
    expect(checkName(0, 3).message).toMatch(/necesita átomos/);
  });

  it("monta la molécula y permite retirar un átomo del modelo resuelto", () => {
    openAt("fq3-10", 2);
    render(<L10 />);
    const press = (name: string) => fireEvent.click(screen.getByRole("button", {name}));
    press("Añadir hidrógeno");
    for (let i = 0; i < 3; i++) press("Añadir oxígeno");
    press("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    press("Devolver oxígeno 4");
    expect(screen.queryByRole("status")).toBeNull();
    press("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });

  it.each([
    ["fq3-11", L11, ["Añadir ion de aluminio", "Añadir ion de óxido", "Añadir ion de óxido"], ["Retirar ion de óxido 3"]],
    ["fq3-13", L13, Array(6).fill(["Calentar", "Pausar"]).flat(), ["Enfriar", "Pausar"]],
    ["fq3-14", L14, ["Vaciar vaso", "Verter 18 g", "Verter 9 g"], ["Vaciar vaso"]],
    ["fq3-15", L15, ["2 átomos de nitrógeno", "5 átomos de oxígeno"], ["5 átomos de oxígeno"]],
  ] as const)("resuelve y modifica el reto %s", (id, Lesson, solve, undo) => {
    openAt(id, 2);
    render(<Lesson />);
    const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    solve.forEach(press);
    press("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    undo.forEach(press);
    expect(screen.queryByRole("status")).toBeNull();
    press("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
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

  it("en las hojas de reto no existen campos de texto", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("los PNG disponibles del tema existen y todos los presentes en disco pesan menos de 150 KB", () => {
    for (const src of TEMA3_READY_SKETCH_SRCS) {
      const fullPath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(fullPath)).toBe(true);
    }
    for (const src of TEMA3_SKETCH_SRCS) {
      const fullPath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      if (!fs.existsSync(fullPath)) continue;
      const size = fs.statSync(fullPath).size;
      expect(size).toBeGreaterThan(0);
      expect(size).toBeLessThan(150 * 1024);
    }
  });

  it("ningún path, line ni polygon dibujado en las 18 hojas contiene NaN ni Infinity", () => {
    const assertCleanSvg = (container: HTMLElement) => {
      for (const p of container.querySelectorAll("path")) {
        expect(p.getAttribute("d") ?? "").not.toMatch(/NaN|Infinity/);
      }
      for (const l of container.querySelectorAll("line")) {
        for (const attr of ["x1", "y1", "x2", "y2"]) {
          expect(l.getAttribute(attr) ?? "").not.toMatch(/NaN|Infinity/);
        }
      }
      for (const poly of container.querySelectorAll("polygon")) {
        expect(poly.getAttribute("points") ?? "").not.toMatch(/NaN|Infinity/);
      }
    };

    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        assertCleanSvg(container);
        for (let k = 0; k < 6; k += 1) {
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || next.hasAttribute("disabled")) break;
          fireEvent.click(next);
          assertCleanSvg(container);
        }
        cleanup();
      }
    }
  });
});
