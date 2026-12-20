import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L05, { checkJump, photon } from "@/components/lesson/notebook/fq3/L05Modelos";
import L06, { checkIon, notation } from "@/components/lesson/notebook/fq3/L06Iones";
import L07, { checkBoron, meanMass } from "@/components/lesson/notebook/fq3/L07Isotopos";
import L08, { checkShells, layout } from "@/components/lesson/notebook/fq3/L08Capas";
import L09, { checkPlace, kind, valence } from "@/components/lesson/notebook/fq3/L09Tabla";
import { charge, sub, sup } from "@/components/lesson/notebook/fq3/ciencia";
import { TEMA2_READY_SKETCH_SRCS, TEMA2_SKETCH_SRCS } from "@/components/lesson/notebook/fq3/tema2-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq3-05", L05],
  ["fq3-06", L06],
  ["fq3-07", L07],
  ["fq3-08", L08],
  ["fq3-09", L09],
] as const;

describe("Física y Química 3.º ESO · 02 El átomo y el sistema periódico", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["modelos-atomicos-bohr", "numero-atomico-masico-iones", "isotopos-masa-atomica", "distribucion-electronica", "tabla-periodica-propiedades"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq3`)).toBe(`fq3-0${5 + i}`));
  });

  it("cálculos del tema", () => {
    expect(photon(3, 2)).toBe(1.89);
    expect(photon(4, 2)).toBe(2.55);
    expect(photon(4, 1)).toBe(12.75);
    expect(sup(18)).toBe("¹⁸");
    expect(sub(8)).toBe("₈");
    expect(charge(-2)).toBe("²⁻");
    expect(charge(1)).toBe("⁺");
    expect(charge(0)).toBe("");
    expect(notation(8, 10, 10).text).toBe("¹⁸₈O²⁻");
    expect(notation(11, 12, 11)).toMatchObject({ Z: 11, A: 23, q: 0 });
    expect(meanMass(35, 37, 75)).toBe(35.5);
    expect(meanMass(10, 11, 20)).toBe(10.8);
    expect(layout([2, 8, 5])).toBe("2 – 8 – 5");
    expect(layout([2, 3, 0])).toBe("2 – 3");
    expect(valence(13)).toBe(3);
    expect(valence(1)).toBe(1);
    expect(kind(3, 2)).toBe("metal");
    expect(kind(2, 5)).toBe("no metal");
    expect(kind(4, 7)).toBe("gas noble");
  });

  it("los retos del tema", () => {
    expect(checkJump(2).ok).toBe(true);
    expect(checkJump(4).message).toMatch(/no emite/);
    expect(checkJump(1).message).toMatch(/12,75 eV/);
    expect(checkIon(8, 10, 10).ok).toBe(true);
    expect(checkIon(6, 6, 6).message).toMatch(/carbono/);
    expect(checkIon(8, 8, 10).message).toMatch(/= 16/);
    expect(checkIon(8, 10, 8).message).toMatch(/= 0; tiene que ser −2/);
    expect(checkIon(8, 10, 6).message).toMatch(/= \+2/);
    expect(checkBoron(20).ok).toBe(true);
    expect(checkBoron(60).message).toMatch(/10,4 u.*Sobra/);
    expect(checkBoron(0).message).toMatch(/11 u.*más boro-10/);
    expect(checkShells([2, 8, 5]).ok).toBe(true);
    expect(checkShells([2, 3, 0]).message).toMatch(/5 electrones/);
    expect(checkShells([2, 5, 8]).message).toMatch(/interior no está llena/);
    expect(checkPlace(3, 2).ok).toBe(true);
    expect(checkPlace(1, 0).message).toMatch(/periodo 1.*grupo 1 .*1 electrón/);
    expect(checkPlace(3, 5).message).toMatch(/grupo 16 .*6 electrones/);
  });

  it("el detector distingue las tres transiciones desde el cuarto nivel", () => {
    openAt("fq3-05", 2);
    render(<L05 />);
    const electron = screen.getByRole("button", { name: /^Electrón en el nivel/ });
    expect(screen.getByText("Sin emisión")).toBeInTheDocument();
    for (const band of ["Infrarrojo", "Visible", "Ultravioleta"]) {
      fireEvent.keyDown(electron, { key: "ArrowDown" });
      expect(screen.getByText(band)).toBeInTheDocument();
    }
  });

  it("construye el ion, reparte los isótopos y llena las capas desde el dibujo", () => {
    for (const [id, Lesson] of [["fq3-06", L06], ["fq3-07", L07], ["fq3-08", L08]] as const) {
      openAt(id, 2);
      render(<Lesson />);
      const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
      if (id === "fq3-06") {
        press("Retirar un protón");
        for (const particle of ["protón", "neutrón", "electrón"]) {
          for (let i = 0; i < (particle === "protón" ? 3 : 4); i++) press(`Añadir un ${particle}`);
        }
      } else if (id === "fq3-07") {
        for (let i = 1; i <= 8; i++) press(`Ficha ${i}, boro-10`);
      } else {
        for (let i = 1; i <= 5; i++) {
          press(`Capa 2, posición ${i+3}`);
          press(`Capa 3, posición ${i}`);
        }
      }
      press("Comprobar construcción");
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
      cleanup();
      localStorage.clear();
    }
  });

  it("evita los huecos del primer periodo y reconoce el helio", () => {
    openAt("fq3-09", 2);
    render(<L09 />);
    const tile = screen.getByRole("button", { name: /^Ficha en el periodo/ });
    fireEvent.keyDown(tile, {key:"ArrowRight"});
    expect(tile).toHaveAccessibleName("Ficha en el periodo 1, grupo 18");
    expect(checkPlace(1,7).message).toContain("dos electrones");
    for (const key of ["ArrowLeft","ArrowDown","ArrowDown","ArrowRight","ArrowRight"]) fireEvent.keyDown(tile, { key });
    fireEvent.click(screen.getByRole("button", {name: "Comprobar construcción"}));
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
    for (const src of TEMA2_READY_SKETCH_SRCS) {
      const fullPath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(fullPath)).toBe(true);
    }
    for (const src of TEMA2_SKETCH_SRCS) {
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
