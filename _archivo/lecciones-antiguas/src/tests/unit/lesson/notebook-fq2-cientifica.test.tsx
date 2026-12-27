import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import L01, { checkFairTest } from "@/components/lesson/notebook/fq2/L01Metodo";
import L02, { checkComma, scientific } from "@/components/lesson/notebook/fq2/L02Magnitudes";
import L03, { checkReading } from "@/components/lesson/notebook/fq2/L03Medida";
import L04, { checkFit } from "@/components/lesson/notebook/fq2/L04Graficas";
import L05, { checkMeniscus } from "@/components/lesson/notebook/fq2/L05Laboratorio";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("Física y Química 2.º ESO · 01 La actividad científica", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    const slugs = ["metodo-cientifico", "magnitudes-unidades-si", "medida-error-cifras", "tablas-graficas-proporcionalidad", "laboratorio-seguridad-instrumentos"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`${s}-fq2`)).toBe(`fq2-0${i + 1}`));
  });

  it("experimento justo: solo cambia la variable independiente", () => {
    expect(checkFairTest({ water: 2, power: 2 }).ok).toBe(true);
    expect(checkFairTest({ water: 2, power: 3 }).message).toMatch(/dos cosas a la vez/);
    expect(checkFairTest({ water: 1, power: 3 }).message).toMatch(/estudias la potencia/);
    expect(checkFairTest({ water: 1, power: 2 }).ok).toBe(false);
  });

  it("notación científica moviendo la coma", () => {
    expect(scientific(1)).toMatchObject({ mant: "0,00042", exp: 0 });
    expect(scientific(5)).toMatchObject({ mant: "4,2", exp: -4 });
    expect(checkComma(5).ok).toBe(true);
    expect(checkComma(3).message).toMatch(/menor que 1/);
    expect(checkComma(6).message).toMatch(/pasa de 10/);
  });

  it("lecturas: regla, recta y probeta", () => {
    expect(checkReading(123).ok).toBe(true);
    expect(checkReading(125).message).toMatch(/12,5 cm: 2 mm más allá/);
    expect(checkFit(9).ok).toBe(true);
    expect(checkFit(11 - 1).message).toMatch(/por encima/);
    expect(checkFit(6).message).toMatch(/por debajo/);
    expect(checkMeniscus(42).ok).toBe(true);
    expect(checkMeniscus(43).message).toMatch(/borde de arriba/);
    expect(checkMeniscus(38).message).toMatch(/4 divisiones por debajo/);
  });

  it("cada hoja se dibuja en todos sus pasos y su título coincide con la pestaña", () => {
    for (const [id, Lesson, sheets] of [
      ["fq2-01", L01, 4],
      ["fq2-02", L02, 4],
      ["fq2-03", L03, 4],
      ["fq2-04", L04, 4],
      ["fq2-05", L05, 5],
    ] as const) {
      for (let page = 0; page < sheets; page += 1) {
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
    for (const [id, Lesson, page] of [
      ["fq2-01", L01, 3],
      ["fq2-02", L02, 3],
      ["fq2-03", L03, 3],
      ["fq2-04", L04, 3],
      ["fq2-05", L05, 4],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status").getAttribute("data-correct")).toBe("false");
      cleanup();
      localStorage.clear();
    }
  });
});
