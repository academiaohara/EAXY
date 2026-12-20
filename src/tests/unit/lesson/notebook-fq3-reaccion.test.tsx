import fs from "node:fs";
import path from "node:path";
import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L16, { METHANE, checkMethane } from "@/components/lesson/notebook/fq3/L16Ajuste";
import L17, { checkLavoisier, tilt } from "@/components/lesson/notebook/fq3/L17Masa";
import L18, { checkTemperature, reactionTime, speedFactor } from "@/components/lesson/notebook/fq3/L18Velocidad";
import L19, { checkLevel, releasedEnergy } from "@/components/lesson/notebook/fq3/L19Energia";
import L20, { burn, checkEmission } from "@/components/lesson/notebook/fq3/L20Industria";
import { TEMA4_READY_SKETCH_SRCS, TEMA4_SKETCH_SRCS } from "@/components/lesson/notebook/fq3/tema4-sketches";
import { MOL, ReactionBench, atomsOf, balanceStatus, equation, sideAtoms, validCounts, type Counts } from "@/components/lesson/notebook/interactivos/Reaccion";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq3-16", L16],
  ["fq3-17", L17],
  ["fq3-18", L18],
  ["fq3-19", L19],
  ["fq3-20", L20],
] as const;

describe("Banco de reacción", () => {
  it("cuenta átomos por molécula y por lado", () => {
    expect(atomsOf(MOL.CH4)).toEqual({ C: 1, H: 4 });
    expect(atomsOf(MOL.CO2)).toEqual({ O: 2, C: 1 });
    const c = { CH4: 1, O2: 2, CO2: 1, H2O: 2 };
    expect(sideAtoms(METHANE, c, "R")).toEqual({ C: 1, H: 4, O: 4 });
    expect(sideAtoms(METHANE, c, "P")).toEqual({ O: 4, C: 1, H: 4 });
  });

  it("sabe si está ajustada y si los coeficientes son mínimos", () => {
    expect(balanceStatus(METHANE, { CH4: 1, O2: 2, CO2: 1, H2O: 2 })).toMatchObject({ balanced: true, minimal: true, empty: false });
    expect(balanceStatus(METHANE, { CH4: 2, O2: 4, CO2: 2, H2O: 4 })).toMatchObject({ balanced: true, minimal: false });
    expect(balanceStatus(METHANE, { CH4: 1, O2: 1, CO2: 1, H2O: 1 }).balanced).toBe(false);
    expect(balanceStatus(METHANE, { CH4: 0, O2: 0, CO2: 0, H2O: 0 })).toMatchObject({ empty: true, balanced: false });
    expect(equation(METHANE, { CH4: 1, O2: 2, CO2: 1, H2O: 2 })).toBe("CH₄ + 2 O₂ → CO₂ + 2 H₂O");
    expect(validCounts({ CH4: 1, O2: 5, CO2: 1, H2O: 1 }, ["CH4", "O2", "CO2", "H2O"])).toBe(false);
    expect(validCounts({ CH4: 1, O2: 2, CO2: 1, H2O: 2 }, ["CH4", "O2", "CO2", "H2O"])).toBe(true);
  });

  it("se ajusta pulsando «+» y las moléculas", () => {
    function Harness() {
      const [c, setC] = useState<Counts>({ CH4: 1, O2: 1, CO2: 1, H2O: 1 });
      return (
        <>
          <svg viewBox="0 0 480 320">
            <ReactionBench species={METHANE} counts={c} onChange={setC} />
          </svg>
          <output>{equation(METHANE, c)}</output>
        </>
      );
    }
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Añadir una molécula de O₂" }));
    fireEvent.keyDown(screen.getByRole("button", { name: "Añadir una molécula de H₂O" }), { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: "Añadir una molécula de H₂O" }));
    expect(screen.getByRole("status")).toHaveTextContent("CH₄ + 2 O₂ → CO₂ + 3 H₂O");
    fireEvent.click(screen.getAllByRole("button", { name: /^Quitar una molécula de H₂O/ })[0]);
    expect(screen.getByRole("status")).toHaveTextContent("CH₄ + 2 O₂ → CO₂ + 2 H₂O");
    expect(screen.getByText("C: 1 = 1")).toBeInTheDocument();
    expect(screen.getByText("H: 4 = 4")).toBeInTheDocument();
    expect(screen.getByText("O: 4 = 4")).toBeInTheDocument();
  });
});

describe("Física y Química 3.º ESO · 04 La reacción química", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["ecuaciones-quimicas-ajuste", "conservacion-masa-calculos", "velocidad-reaccion", "combustion-oxidacion-energia", "aplicaciones-industriales-ambientales"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq3`)).toBe(`fq3-${16 + i}`));
  });

  it("cálculos del tema", () => {
    expect(tilt(40, 40)).toBe(0);
    expect(tilt(30, 40)).toBeGreaterThan(0);
    expect(speedFactor(40)).toBe(4);
    expect(reactionTime(40)).toBe(3);
    expect(reactionTime(0)).toBe(48);
    expect(releasedEnergy(-600)).toBe(600);
    expect(burn(16)).toEqual({ o2: 64, co2: 44, h2o: 36 });
    expect(burn(48).co2).toBe(132);
  });

  it("los retos del tema", () => {
    expect(checkMethane({ CH4: 1, O2: 2, CO2: 1, H2O: 2 }).ok).toBe(true);
    expect(checkMethane({ CH4: 1, O2: 1, CO2: 1, H2O: 1 }).message).toMatch(/4 H a la izquierda y 2 a la derecha/);
    expect(checkMethane({ CH4: 2, O2: 4, CO2: 2, H2O: 4 }).message).toMatch(/simplificar/);
    expect(checkMethane({ CH4: 0, O2: 2, CO2: 1, H2O: 2 }).message).toMatch(/al menos una molécula/);
    expect(checkLavoisier(16).ok).toBe(true);
    expect(checkLavoisier(6).message).toMatch(/= 30 g.*Falta oxígeno/);
    expect(checkLavoisier(20).message).toMatch(/Sobra oxígeno/);
    expect(checkTemperature(40).ok).toBe(true);
    expect(checkTemperature(20).message).toMatch(/tarda 12 min.*Calienta/);
    expect(checkTemperature(50).message).toMatch(/1,5 min.*enfría/);
    expect(checkLevel(-600).ok).toBe(true);
    expect(checkLevel(200).message).toMatch(/endotérmica/);
    expect(checkLevel(0).message).toMatch(/no se desprende nada/);
    expect(checkLevel(-400).message).toMatch(/se desprenden 400 kJ/);
    expect(checkEmission(48).ok).toBe(true);
    expect(checkEmission(16).message).toMatch(/= 44 g/);
  });

  it.each([
    ["fq3-17", L17, "Pesa de 10 g de oxígeno", "Pesa de 6 g de oxígeno"],
    ["fq3-18", L18, "Ensayar a 40 °C", "Ensayar a 30 °C"],
    ["fq3-20", L20, "Depósito de 32 g de metano", "Depósito de 16 g de metano"],
  ] as const)("resuelve y modifica el experimento %s", (id, Lesson, solve, undo) => {
    openAt(id, 2);
    render(<Lesson />);
    const button = (name: string) => screen.getByRole("button", { name });
    fireEvent.keyDown(button(solve), { key: "Enter" });
    expect(button(solve)).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(button("Comprobar construcción"));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
    fireEvent.click(button(undo));
    expect(screen.queryByRole("status")).toBeNull();
    fireEvent.click(button("Comprobar construcción"));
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
    for (const src of TEMA4_READY_SKETCH_SRCS) {
      const fullPath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(fullPath)).toBe(true);
    }
    for (const src of TEMA4_SKETCH_SRCS) {
      const fullPath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      if (!fs.existsSync(fullPath)) continue;
      const size = fs.statSync(fullPath).size;
      expect(size).toBeGreaterThan(0);
      expect(size).toBeLessThan(150 * 1024);
    }
  });

  it("ningún path, line ni polygon dibujado en las 15 hojas contiene NaN ni Infinity", () => {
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
