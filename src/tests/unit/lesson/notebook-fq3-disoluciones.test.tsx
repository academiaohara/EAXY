import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L21, { checkMolarity, molarity } from "@/components/lesson/notebook/fq3/L21Concentracion";
import L22, { checkCooling, crystals, solubility } from "@/components/lesson/notebook/fq3/L22Cristalizacion";
import L23, { checkDilution, diluted } from "@/components/lesson/notebook/fq3/L23Dilucion";
import L24, { TECHS, apply, checkStages, run } from "@/components/lesson/notebook/fq3/L24Separacion";
import { TEMA5_READY_SKETCH_SRCS, TEMA5_SKETCH_SRCS } from "@/components/lesson/notebook/fq3/tema5-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq3-21", L21],
  ["fq3-22", L22],
  ["fq3-23", L23],
  ["fq3-24", L24],
] as const;
const step = (t: (typeof TECHS)[number]) => TECHS.indexOf(t);

describe("Física y Química 3.º ESO; 05 Disoluciones", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    const slugs = ["concentracion-disoluciones", "solubilidad-cristalizacion", "preparacion-diluciones", "separacion-mezclas-etapas"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq3`)).toBe(`fq3-${21 + i}`));
  });

  it("cálculos del tema", () => {
    expect(molarity(11.7, 58.5, 200)).toBeCloseTo(1, 9);
    expect(molarity(11.7, 58.5, 400)).toBeCloseTo(0.5, 9);
    expect(solubility(20)).toBe(32);
    expect(solubility(60)).toBe(110);
    expect(solubility(25)).toBe(39);
    expect(crystals(20)).toBe(78);
    expect(diluted(50, 100, 250)).toBe(20);
    expect(diluted(100, 50, 500)).toBe(10);
    expect(apply("filtración", ["hierro", "arena", "sal", "agua"]).out).toEqual(["hierro", "arena"]);
    expect(apply("imán", ["arena", "sal", "agua"]).out).toEqual([]);
    expect(run([step("imán"), step("filtración"), step("evaporación")]).left).toEqual(["sal"]);
  });

  it("los retos del tema", () => {
    expect(checkMolarity(200).ok).toBe(true);
    expect(checkMolarity(500).message).toMatch(/=\s0,4\smol\/L.*demasiada\sagua/);
    expect(checkMolarity(150).message).toMatch(/≈\s1,333\smol\/L.*Falta\sagua/);
    expect(checkCooling(20).ok).toBe(true);
    expect(checkCooling(60).message).toMatch(/enfriarla/);
    expect(checkCooling(30).message).toMatch(/caben\s46\sg.*=\s64\sg/);
    expect(checkDilution(50).ok).toBe(true);
    expect(checkDilution(20).message).toMatch(/=\s4\sg\/L/);
    expect(checkStages([step("imán"), step("filtración"), step("evaporación")]).ok).toBe(true);
    expect(checkStages([step("imán"), step("filtración"), step("destilación")]).ok).toBe(true);
    expect(checkStages([1, 1, 1]).message).toMatch(/etapa 1, la filtración saca a la vez hierro y arena/);
    expect(checkStages([step("evaporación"), step("imán"), step("filtración")]).message).toMatch(/etapa 3, la filtración no separa nada: no hay líquido/);
    expect(checkStages([step("decantación"), 0, 1]).message).toMatch(/etapa 1, la decantación no separa nada/);
  });

  it.each([
    ["fq3-21", L21, ["Matraz de 200 mL"], "Matraz de 250 mL"],
    ["fq3-23", L23, ["Vaciar pipeta", "Aspirar 20 mL", "Aspirar 30 mL"], "Vaciar pipeta"],
    ["fq3-24", L24, ["Elegir imán", /^Etapa 1:/, "Elegir destilación", /^Etapa 3:/], /^Etapa 1:/],
  ] as const)("resuelve y modifica el reto %s", (id, Lesson, solve, undo) => {
    openAt(id, 2);
    render(<Lesson />);
    const press = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", {name}));
    solve.forEach(press);
    press("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    press(undo);
    expect(screen.queryByRole("status")).toBeNull();
    press("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });

  it("enfría la disolución con el teclado y obtiene 78 g de cristales", () => {
    openAt("fq3-22", 2);
    render(<L22 />);
    for (const T of [60, 50, 40, 30]) {
      fireEvent.keyDown(screen.getByRole("button", {name: `Disolución a ${T} °C`}), {key:"ArrowLeft"});
    }
    fireEvent.click(screen.getByRole("button", {name:"Comprobar construcción"}));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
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

  it("las etapas de la separación se cambian pulsándolas", () => {
    openAt("fq3-24", 2);
    render(<L24 />);
    fireEvent.click(screen.getByRole("button", { name: /^Etapa 1: filtración/ }));
    fireEvent.click(screen.getByRole("button", { name: /^Etapa 1: decantación/ }));
    fireEvent.click(screen.getByRole("button", { name: /^Etapa 1: evaporación/ }));
    fireEvent.click(screen.getByRole("button", { name: /^Etapa 1: destilación/ }));
    fireEvent.keyDown(screen.getByRole("button", { name: /^Etapa 3: filtración/ }), { key: "Enter" });
    fireEvent.keyDown(screen.getByRole("button", { name: /^Etapa 3: decantación/ }), { key: " " });
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status").getAttribute("data-correct")).toBe("true");
  });

  it("ningún reto incluye entradas de texto", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox").length).toBe(0);
      cleanup();
      localStorage.clear();
    }
  });

  it("los PNG marcados como listos del tema existen en public/ y pesan menos de 150 KB", () => {
    for (const src of TEMA5_READY_SKETCH_SRCS) {
      const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(filePath)).toBe(true);
    }
    for (const src of TEMA5_SKETCH_SRCS) {
      const filePath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      if (fs.existsSync(filePath)) {
        expect(fs.statSync(filePath).size).toBeLessThan(150 * 1024);
      }
    }
  });

  it("ninguna hoja dibuja trazos con NaN o Infinity", () => {
    for (const [id, Lesson] of LESSONS) {
      for (let page = 0; page < 3; page += 1) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (let k = 0; k < 6; k += 1) {
          for (const el of container.querySelectorAll("path, line, polygon")) {
            for (const attr of ["d", "x1", "y1", "x2", "y2", "points"]) {
              const val = el.getAttribute(attr);
              if (val) {
                expect(val).not.toMatch(/NaN|Infinity/);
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
