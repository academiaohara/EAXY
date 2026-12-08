import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T41, { checkProporcionalidadMx3Eso } from "@/components/lesson/notebook/eso3/T41ProporcionalidadMx";
import T42, { checkFuncionMxN3Eso } from "@/components/lesson/notebook/eso3/T42FuncionMxN";
import T43, { checkFuncionConstante3Eso } from "@/components/lesson/notebook/eso3/T43FuncionConstante";
import T44, { checkPuntoPendiente3Eso } from "@/components/lesson/notebook/eso3/T44RectaPuntoPendiente";
import T45, { checkRectaDosPuntos3Eso } from "@/components/lesson/notebook/eso3/T45RectaDosPuntos";
import T46, { checkFormaGeneral3Eso } from "@/components/lesson/notebook/eso3/T46FormaGeneralRecta";
import T47, { checkEstudioConjunto3Eso } from "@/components/lesson/notebook/eso3/T47AplicacionesLineal";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 08 Funciones lineales", () => {
  it("las siete lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("proporcionalidad-mx-3eso")).toBe("n3e-41");
    expect(notebookTopicForLesson("funcion-mx-n-3eso")).toBe("n3e-42");
    expect(notebookTopicForLesson("funcion-constante-3eso")).toBe("n3e-43");
    expect(notebookTopicForLesson("recta-punto-pendiente-3eso")).toBe("n3e-44");
    expect(notebookTopicForLesson("recta-dos-puntos-3eso")).toBe("n3e-45");
    expect(notebookTopicForLesson("forma-general-recta-3eso")).toBe("n3e-46");
    expect(notebookTopicForLesson("aplicaciones-funcion-lineal-3eso")).toBe("n3e-47");
  });

  it("validadores puros de los siete retos", () => {
    expect(checkProporcionalidadMx3Eso(4, -3, 3).ok).toBe(true);
    expect(checkProporcionalidadMx3Eso(0, 0, 3).message).toMatch(/x > 0/);
    expect(checkProporcionalidadMx3Eso(2, 2, 3).message).toMatch(/−3\/4/);
    expect(checkProporcionalidadMx3Eso(4, -3, 1).message).toMatch(/x = −4/);

    expect(checkFuncionMxN3Eso(5, -1).ok).toBe(true);
    expect(checkFuncionMxN3Eso(2, -1).message).toMatch(/\(0, 5\)/);
    expect(checkFuncionMxN3Eso(5, 3).message).toMatch(/−1/);

    expect(checkFuncionConstante3Eso(-2, -2, 2, -2).ok).toBe(true);
    expect(checkFuncionConstante3Eso(1, -2, 1, -2).message).toMatch(/mismo punto/);
    expect(checkFuncionConstante3Eso(-2, 1, -2, 3).message).toMatch(/vertical/);
    expect(checkFuncionConstante3Eso(-2, 1, 2, 3).message).toMatch(/no es constante/);
    expect(checkFuncionConstante3Eso(-2, 1, 2, 1).message).toMatch(/−2/);

    expect(checkPuntoPendiente3Eso(-3, 1, 1, 6).ok).toBe(true);
    expect(checkPuntoPendiente3Eso(0, 2, 1, 6).message).toMatch(/\(−3, 1\)/);
    expect(checkPuntoPendiente3Eso(-3, 1, -3, 1).message).toMatch(/Separa/);
    expect(checkPuntoPendiente3Eso(-3, 1, -3, 4).message).toMatch(/vertical/);
    expect(checkPuntoPendiente3Eso(-3, 1, 1, 4).message).toMatch(/5\/4/);

    expect(checkRectaDosPuntos3Eso(-2, 5, 4, 2, 4).ok).toBe(true);
    expect(checkRectaDosPuntos3Eso(-3, 2, 4, 2, 4).message).toMatch(/\(−2, 5\)/);
    expect(checkRectaDosPuntos3Eso(-2, 5, 3, 5, 4).message).toMatch(/\(4, 2\)/);
    expect(checkRectaDosPuntos3Eso(-2, 5, 4, 2, 1).message).toMatch(/\(0, 4\)/);

    expect(checkFormaGeneral3Eso(6, 4).ok).toBe(true);
    expect(checkFormaGeneral3Eso(3, 4).message).toMatch(/x = 6/);
    expect(checkFormaGeneral3Eso(6, 2).message).toMatch(/y = 4/);

    expect(checkEstudioConjunto3Eso(40, 90, 8, 100).ok).toBe(true);
    expect(checkEstudioConjunto3Eso(70, 90, 8, 100).message).toMatch(/40 L/);
    expect(checkEstudioConjunto3Eso(40, 110, 8, 100).message).toMatch(/90 L/);
    expect(checkEstudioConjunto3Eso(40, 90, 4, 60).message).toMatch(/\(8, 100\)/);
  });

  it("los retos no tienen campos de texto y muestran el botón comprobar", () => {
    for (const [id, Lesson] of [
      ["n3e-41", T41],
      ["n3e-42", T42],
      ["n3e-43", T43],
      ["n3e-44", T44],
      ["n3e-45", T45],
      ["n3e-46", T46],
      ["n3e-47", T47],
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
      ["n3e-41", T41],
      ["n3e-42", T42],
      ["n3e-43", T43],
      ["n3e-44", T44],
      ["n3e-45", T45],
      ["n3e-46", T46],
      ["n3e-47", T47],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
