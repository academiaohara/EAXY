import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E60, { checkConceptoFuncion } from "@/components/lesson/notebook/eso2/E60ConceptoFuncion";
import E61, { checkPerfilCiclista } from "@/components/lesson/notebook/eso2/E61CrecimientoExtremos";
import E62, { checkProporcionalidadMx } from "@/components/lesson/notebook/eso2/E62ProporcionalidadMx";
import E63, { checkFuncionLineal } from "@/components/lesson/notebook/eso2/E63FuncionLineal";
import E64, { checkFuncionConstante } from "@/components/lesson/notebook/eso2/E64FuncionConstante";
import E65, { checkEcuacionRecta } from "@/components/lesson/notebook/eso2/E65EcuacionRecta";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · 11 Funciones", () => {
  it("las seis lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("concepto-funcion-2eso")).toBe("n2e-60");
    expect(notebookTopicForLesson("crecimiento-extremos-2eso")).toBe("n2e-61");
    expect(notebookTopicForLesson("proporcionalidad-mx-2eso")).toBe("n2e-62");
    expect(notebookTopicForLesson("funcion-lineal-2eso")).toBe("n2e-63");
    expect(notebookTopicForLesson("funcion-constante-2eso")).toBe("n2e-64");
    expect(notebookTopicForLesson("ecuacion-recta-2eso")).toBe("n2e-65");
  });

  it("validadores puros de los seis retos", () => {
    expect(checkConceptoFuncion(3, 4, 3, 6).ok).toBe(true);
    expect(checkConceptoFuncion(2, 3, 2, 7).ok).toBe(true);
    expect(checkConceptoFuncion(1, 2, 6, 7).message).toMatch(/misma vertical/);
    expect(checkConceptoFuncion(6, 7, 6, 7).message).toMatch(/un solo valor de y/);
    expect(checkConceptoFuncion(3, 4, 3, 4).message).toMatch(/otro punto/);
    expect(checkConceptoFuncion(3, 5, 3, 6).message).toMatch(/sobre la gráfica/);

    expect(checkPerfilCiclista(7, 7, 1, 4).ok).toBe(true);
    // El reto admite varias soluciones: el máximo 7 en el tramo constante, al final o en los dos.
    expect(checkPerfilCiclista(7, 7, 1, 2).ok).toBe(true);
    expect(checkPerfilCiclista(5, 5, 1, 7).ok).toBe(true);
    // Los tramos se comprueban en orden y después el máximo y el mínimo.
    expect(checkPerfilCiclista(2, 2, 1, 4).message).toMatch(/tiene que crecer/);
    expect(checkPerfilCiclista(7, 5, 1, 4).message).toMatch(/constante/);
    expect(checkPerfilCiclista(7, 7, 7, 4).message).toMatch(/decrecer/);
    expect(checkPerfilCiclista(7, 7, 1, 1).message).toMatch(/De x = 6 a x = 8/);
    expect(checkPerfilCiclista(5, 5, 1, 4).message).toMatch(/máximo de altura 7/);
    expect(checkPerfilCiclista(7, 7, 3, 4).message).toMatch(/mínimo de altura 1/);

    expect(checkProporcionalidadMx(3, 9).ok).toBe(true);
    expect(checkProporcionalidadMx(1, 9).message).toMatch(/pendiente m = 1/);
    expect(checkProporcionalidadMx(3, 6).message).toMatch(/3 · 3 = 9/);

    expect(checkFuncionLineal(3, 2).ok).toBe(true);
    expect(checkFuncionLineal(-1, 2).message).toMatch(/\(0, 3\)/);
    expect(checkFuncionLineal(3, 1).message).toMatch(/pendiente m = 1/);

    expect(checkFuncionConstante(4, 4).ok).toBe(true);
    expect(checkFuncionConstante(2, 5).message).toMatch(/no es constante/);
    expect(checkFuncionConstante(3, 3).message).toMatch(/y = 4/);

    expect(checkEcuacionRecta(0, 2, 2, 5).ok).toBe(true);
    expect(checkEcuacionRecta(0, 2, 4, 8).ok).toBe(true);
    expect(checkEcuacionRecta(1, 4, 2, 5).message).toMatch(/\(0, 2\)/);
    expect(checkEcuacionRecta(0, 2, 0, 5).message).toMatch(/x > 0/);
    expect(checkEcuacionRecta(0, 2, 2, 6).message).toMatch(/5 €/);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n2e-60", E60],
      ["n2e-61", E61],
      ["n2e-62", E62],
      ["n2e-63", E63],
      ["n2e-64", E64],
      ["n2e-65", E65],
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
      ["n2e-60", E60],
      ["n2e-61", E61],
      ["n2e-62", E62],
      ["n2e-63", E63],
      ["n2e-64", E64],
      ["n2e-65", E65],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
