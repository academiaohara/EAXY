import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { add, checkSum, dot, modulus } from "@/components/lesson/notebook/fq4/L01Vectores";
import L02, { absoluteError, checkCalibration, mean, reading, relativeError } from "@/components/lesson/notebook/fq4/L02Error";
import L03, { DATA, checkFit, leastSquares, sides, slope } from "@/components/lesson/notebook/fq4/L03AjusteLineal";
import { TEMA1_FQ4_READY_SRCS } from "@/components/lesson/notebook/fq4/tema1-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq4-01", L01],
  ["fq4-02", L02],
  ["fq4-03", L03],
] as const;

describe("Física y Química 4.º ESO · 01 La actividad científica: magnitudes", () => {
  it("las tres lecciones del tema abren su libreta", () => {
    const slugs = ["magnitudes-escalares-vectoriales", "error-incertidumbre-medida", "analisis-datos-ajuste-lineal"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq4`)).toBe(`fq4-0${1 + i}`));
  });

  it("cálculos del tema", () => {
    expect(modulus(3, 4)).toBe(5);
    expect(add({ x: 4, y: 1 }, { x: -3, y: 4 })).toEqual({ x: 1, y: 5 });
    expect(dot({ x: 2, y: 3 }, { x: 4, y: -1 })).toBe(5);
    expect(reading(-4)).toBe(50);
    expect(absoluteError(49)).toBe(1);
    expect(relativeError(49)).toBe(2);
    expect(mean([9.6, 9.8, 10])).toBeCloseTo(9.8, 9);
    expect(slope(10, 22)).toBe(2);
    const ls = leastSquares(DATA);
    expect(ls.a).toBeCloseTo(2, 2);
    expect(ls.b).toBeCloseTo(10.04, 2);
    expect(sides(10, 22)).toEqual({ above: 3, below: 2 });
  });

  it("los retos del tema", () => {
    expect(checkSum(-3, 4).ok).toBe(true);
    expect(checkSum(1, 1).message).toMatch(/Rₓ = 4 \+ \(1\) = 5.*R_y = 1 \+ \(1\) = 2/);
    expect(checkSum(-3, 1).message).toMatch(/R_y = 1 \+ \(1\) = 2/);
    expect(checkCalibration(-4).ok).toBe(true);
    expect(checkCalibration(2).message).toMatch(/\+1 g.*53 g.*error absoluto 3 g y relativo 6 %/);
    expect(checkCalibration(-3).message).toMatch(/−1,5 g.*50,5 g.*relativo 1 %/);
    expect(checkFit(10, 22).ok).toBe(true);
    expect(checkFit(12, 19).message).toMatch(/L ≈ 12 \+ 1,17 · F/);
    expect(checkFit(8, 20).message).toMatch(/por encima/);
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

  it("la pesa parte de 52,0 g y permite calibrar en vacío y comprobar con carga", () => {
    openAt("fq4-02", 2);
    render(<L02 />);
    const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    expect(screen.getByText("52,0 g")).toBeInTheDocument();
    click("Retirar pesa patrón");
    expect(screen.getByText("2,0 g")).toBeInTheDocument();
    for (let i = 0; i < 4; i++) click("Bajar el cero medio gramo");
    click("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
    click("Colocar pesa patrón");
    click("Comprobar construcción");
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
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
    for (const src of TEMA1_FQ4_READY_SRCS) {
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
