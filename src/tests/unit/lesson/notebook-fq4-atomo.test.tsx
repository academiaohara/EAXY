import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L04, { checkIron, configText, hund, unpaired } from "@/components/lesson/notebook/fq4/L04Configuracion";
import L05, { blockOf, checkPlace, exists } from "@/components/lesson/notebook/fq4/L05TablaBloques";
import L06, { PERIOD3, TARGET, checkIonization } from "@/components/lesson/notebook/fq4/L06Propiedades";
import { TEMA2_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema2-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-04", L04],
  ["fq4-05", L05],
  ["fq4-06", L06],
] as const;

describe("Física y Química 4.º ESO · 02 El átomo y la tabla periódica", () => {
  it("las tres lecciones del tema abren su libreta", () => {
    const slugs = ["configuracion-electronica", "tabla-periodica-configuracion", "propiedades-periodicas"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-0${4 + i}`));
  });

  it("cálculos del tema", () => {
    expect(hund(3, 3)).toEqual([1, 1, 1]);
    expect(hund(6, 5)).toEqual([2, 1, 1, 1, 1]);
    expect(unpaired(6, 5)).toBe(4);
    expect(unpaired(10, 5)).toBe(0);
    expect(configText({ "4s": 2, "3d": 6, "4p": 0 })).toBe("[Ar] 4s² 3d⁶");
    expect(checkPlace(1, 18).message).toContain("bloque s");
    expect(blockOf(8)).toBe("d");
    expect(blockOf(16)).toBe("p");
    expect(exists(3, 8)).toBe(false);
    expect(exists(4, 8)).toBe(true);
    expect(PERIOD3[TARGET].el).toBe("Cl");
  });

  it("los retos del tema", () => {
    expect(checkIron({ "4s": 2, "3d": 6, "4p": 0 }).ok).toBe(true);
    expect(checkIron({ "4s": 2, "3d": 5, "4p": 0 }).message).toMatch(/7 electrones/);
    expect(checkIron({ "4s": 0, "3d": 8, "4p": 0 }).message).toMatch(/4s.*antes/);
    expect(checkIron({ "4s": 2, "3d": 4, "4p": 2 }).message).toMatch(/4p/);
    expect(checkPlace(4, 8).ok).toBe(true);
    expect(checkPlace(3, 8).message).toMatch(/no hay ningún elemento/);
    expect(checkPlace(4, 16).message).toMatch(/bloque p/);
    expect(checkPlace(3, 2).message).toMatch(/periodo 3.*bloque s/);
    expect(checkIonization(6).ok).toBe(true);
    expect(checkIonization(0).message).toMatch(/Na cuesta 496 kJ\/mol/);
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

  it("conserva las mediciones del periodo al comparar dos elementos", () => {
    openAt("fq4-06", 2);
    render(<L06 />);
    for (const el of ["Mg", "Al", "Cl"]) fireEvent.click(screen.getByRole("button", { name: "Medir " + el }));
    expect(screen.getByText("738")).toBeInTheDocument();
    expect(screen.getByText("578")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("los orbitales del hierro se llenan pulsando", () => {
    openAt("fq4-04", 2);
    render(<L04 />);
    const row = (k: string) => screen.getByRole("button", { name: new RegExp(`^Subnivel ${k}:`) });
    fireEvent.click(row("4s"));
    fireEvent.keyDown(row("4s"), { key: "Enter" });
    for (let i = 0; i < 6; i += 1) fireEvent.click(row("3d"));
    expect(row("3d")).toHaveAccessibleName(/6 de 10/);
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
    for (const src of TEMA2_FQ4_READY_SRCS) {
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
