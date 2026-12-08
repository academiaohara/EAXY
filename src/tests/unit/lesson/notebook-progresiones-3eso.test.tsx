import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T15, { checkSequenceTowers } from "@/components/lesson/notebook/eso3/T15Sucesiones";
import T16, { checkTheaterRows } from "@/components/lesson/notebook/eso3/T16ProgresionesAritmeticas";
import T17, { checkGaussRect } from "@/components/lesson/notebook/eso3/T17SumaAritmetica";
import T18, { checkGeometricGrowth } from "@/components/lesson/notebook/eso3/T18ProgresionesGeometricas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 03 Progresiones", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("sucesiones-3eso")).toBe("n3e-15");
    expect(notebookTopicForLesson("progresiones-aritmeticas-3eso")).toBe("n3e-16");
    expect(notebookTopicForLesson("suma-progresion-aritmetica-3eso")).toBe("n3e-17");
    expect(notebookTopicForLesson("progresiones-geometricas-3eso")).toBe("n3e-18");
  });

  it("validadores puros de los cuatro retos", () => {
    expect(checkSequenceTowers([1, 4, 7, 10]).ok).toBe(true);
    expect(checkSequenceTowers([3, 3, 3, 3]).ok).toBe(false);
    expect(checkSequenceTowers([1, 5, 7, 10]).message).toMatch(/a₂ = 3 · 2 − 2 = 4/);

    expect(checkTheaterRows(6, 7.5, 9).ok).toBe(true);
    expect(checkTheaterRows(5, 7, 10).ok).toBe(false);
    expect(checkTheaterRows(5, 7.5, 9).message).toMatch(/fila 2 va a 6 m/);
    expect(checkTheaterRows(6, 8, 9).message).toMatch(/7,5 m/);
    expect(checkTheaterRows(6, 7.5, 9.5).message).toMatch(/9 m/);

    expect(checkGaussRect([15, 11, 7, 3]).ok).toBe(true);
    expect(checkGaussRect([6, 6, 6, 6]).ok).toBe(false);
    expect(checkGaussRect([15, 10, 7, 3]).message).toMatch(/le corresponde 11/);

    expect(checkGeometricGrowth([4, 8, 16, 32]).ok).toBe(true);
    expect(checkGeometricGrowth([4, 6, 8, 10]).ok).toBe(false);
    expect(checkGeometricGrowth([4, 6, 16, 32]).message).toMatch(/a₃ = 4 · 2 = 8/);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n3e-15", T15],
      ["n3e-16", T16],
      ["n3e-17", T17],
      ["n3e-18", T18],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra la corrección de la construcción inicial sin aprobar", () => {
    for (const [id, Lesson] of [
      ["n3e-15", T15],
      ["n3e-16", T16],
      ["n3e-17", T17],
      ["n3e-18", T18],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
