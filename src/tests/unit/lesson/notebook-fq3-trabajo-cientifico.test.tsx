import fs from "node:fs";
import path from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { checkFair, period } from "@/components/lesson/notebook/fq3/L01Pendulo";
import L02, { checkScale, scientific } from "@/components/lesson/notebook/fq3/L02Notacion";
import L03, { checkFactors, convert, fmt } from "@/components/lesson/notebook/fq3/L03Factores";
import L04, { checkFit, sides } from "@/components/lesson/notebook/fq3/L04Ajuste";
import { pow10 } from "@/components/lesson/notebook/fq3/ciencia";
import { TEMA1_SKETCH_SRCS } from "@/components/lesson/notebook/fq3/tema1-sketches";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["fq3-01", L01],
  ["fq3-02", L02],
  ["fq3-03", L03],
  ["fq3-04", L04],
] as const;

describe("Física y Química 3.º ESO · 01 El trabajo científico", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    const slugs = ["variables-pendulo", "notacion-cientifica-ordenes", "factores-conversion", "graficas-ajuste-informe"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq3`)).toBe(`fq3-0${1 + i}`));
  });

  it("cálculos del tema", () => {
    expect(period(1)).toBeCloseTo(2.007, 3);
    expect(period(0.25)).toBeCloseTo(period(1) / 2);
    expect(pow10(-10)).toBe("10⁻¹⁰");
    expect(pow10(7)).toBe("10⁷");
    expect(scientific(12_700_000)).toEqual({ mant: 1.27, exp: 7 });
    expect(scientific(0.000004)).toEqual({ mant: 4, exp: -6 });
    expect(convert(true, true)).toBe(20);
    expect(fmt(convert(true, false))).toBe("259 200 000");
    expect(fmt(convert(false, true))).toBe("0,00002");
    expect(sides(4)).toEqual({ above: 3, below: 2 });
    expect(sides(3.75).below).toBe(0);
    expect(sides(4.25).above).toBe(0);
  });

  it("los retos del tema", () => {
    expect(checkFair(1, 200, 10).ok).toBe(true);
    expect(checkFair(1, 200, 10).message).toMatch(/T\s≈\s2\ss/);
    expect(checkFair(0.5, 100, 20).message).toMatch(/la longitud y el ángulo/);
    expect(checkFair(1, 100, 10).message).toMatch(/iguales/);
    expect(checkScale(-10, 7).ok).toBe(true);
    expect(checkScale(-3, 7).message).toMatch(/átomo no está en 10⁻³ m/);
    expect(checkScale(-10, 6).message).toMatch(/Tierra no está en 10⁶ m/);
    expect(checkFactors(true, true).ok).toBe(true);
    expect(checkFactors(false, true).message).toMatch(/km no se cancelan/);
    expect(checkFactors(true, false).message).toMatch(/horas no se cancelan/);
    expect(checkFit(4).ok).toBe(true);
    expect(checkFit(3).message).toMatch(/por encima.*subir/);
    expect(checkFit(5).message).toMatch(/por debajo.*bajar/);
  });

  it("permite preparar, colocar, girar y ajustar sin introducir números", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 2);
      render(<Lesson />);
      const move = (name: RegExp, key: string, steps: number) => {
        const handle = screen.getByRole("button", { name });
        for (let i = 0; i < steps; i++) fireEvent.keyDown(handle, { key });
      };
      if (id === "fq3-01") {
        move(/^Bola B/, "ArrowDown", 2);
        move(/^Bola B/, "ArrowLeft", 2);
        fireEvent.click(screen.getByRole("button", { name: "Pesa de 200 g" }));
      } else if (id === "fq3-02") {
        move(/^Tierra en/, "ArrowRight", 5);
        move(/^Átomo en/, "ArrowLeft", 7);
      } else if (id === "fq3-03") {
        fireEvent.click(screen.getByRole("button", { name: /^Factor de kilómetros/ }));
        fireEvent.keyDown(screen.getByRole("button", { name: /^Factor de horas/ }), { key: "Enter" });
      } else {
        move(/^Recta: pendiente/, "ArrowUp", 6);
      }
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
      cleanup();
      localStorage.clear();
    }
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

  it("todos los PNG de libreta del tema existen y pesan menos de 150 KB", () => {
    for (const src of TEMA1_SKETCH_SRCS) {
      const fullPath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
      expect(fs.existsSync(fullPath)).toBe(true);
      const size = fs.statSync(fullPath).size;
      expect(size).toBeGreaterThan(0);
      expect(size).toBeLessThan(150 * 1024);
    }
  });

  it("ningún path ni line dibujado en las 12 hojas contiene NaN ni Infinity", () => {
    const assertCleanSvg = (container: HTMLElement) => {
      for (const p of container.querySelectorAll("path")) {
        const d = p.getAttribute("d") ?? "";
        expect(d).not.toMatch(/NaN|Infinity/);
      }
      for (const l of container.querySelectorAll("line")) {
        for (const attr of ["x1", "y1", "x2", "y2"]) {
          const val = l.getAttribute(attr) ?? "";
          expect(val).not.toMatch(/NaN|Infinity/);
        }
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
