import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T36, { checkFuncionesGraficas } from "@/components/lesson/notebook/eso3/T36FuncionesGraficas";
import T37, { checkCrecimientoExtremos } from "@/components/lesson/notebook/eso3/T37CrecimientoExtremos";
import T38, { checkContinuidad } from "@/components/lesson/notebook/eso3/T38Continuidad";
import T39, { checkTendenciasPeriodicidad } from "@/components/lesson/notebook/eso3/T39TendenciasPeriodicidad";
import T40, { checkExpresionAnalitica } from "@/components/lesson/notebook/eso3/T40ExpresionAnalitica";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 07 Funciones y gráficas", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("funciones-graficas-3eso")).toBe("n3e-36");
    expect(notebookTopicForLesson("crecimiento-extremos-3eso")).toBe("n3e-37");
    expect(notebookTopicForLesson("continuidad-3eso")).toBe("n3e-38");
    expect(notebookTopicForLesson("tendencias-periodicidad-3eso")).toBe("n3e-39");
    expect(notebookTopicForLesson("expresion-analitica-3eso")).toBe("n3e-40");
  });

  it("validadores puros de los cinco retos", () => {
    expect(checkFuncionesGraficas(1, 2, 3, 7, 5, 4, 9, 5).ok).toBe(true);
    expect(checkFuncionesGraficas(2, 3, 2, 6, 6, 5, 8, 3).message).toMatch(/vertical x = 2/);
    expect(checkFuncionesGraficas(2, 2, 3, 7, 5, 4, 9, 5).message).toMatch(/\[1, 9\]/);
    expect(checkFuncionesGraficas(1, 3, 3, 6, 5, 4, 9, 5).message).toMatch(/\[2, 7\]/);
    expect(checkFuncionesGraficas(1, 2, 3, 7, 6, 4, 9, 5).message).toMatch(/\(5, 4\)/);

    expect(checkCrecimientoExtremos(5, 1, 7, 7, 3).ok).toBe(true);
    expect(checkCrecimientoExtremos(4, 1, 7, 7, 3).message).toMatch(/máximo relativo de altura 5/);
    expect(checkCrecimientoExtremos(5, 2, 7, 7, 3).message).toMatch(/mínimo absoluto de altura 1/);
    expect(checkCrecimientoExtremos(5, 1, 6, 7, 3).message).toMatch(/máximo absoluto de altura 7/);
    expect(checkCrecimientoExtremos(5, 1, 7, 5, 3).message).toMatch(/constante en 7/);
    expect(checkCrecimientoExtremos(5, 1, 7, 7, 5).message).toMatch(/altura 3/);

    expect(checkContinuidad(2, 4, 2).ok).toBe(true);
    expect(checkContinuidad(5, 4, 2).message).toMatch(/cerrar el hueco/);
    expect(checkContinuidad(2, 2, 2).message).toMatch(/salto en x = 3/);
    expect(checkContinuidad(2, 4, 4).message).toMatch(/salto descendente de 2 unidades/);

    expect(checkTendenciasPeriodicidad(6, 9, 6, 2).ok).toBe(true);
    expect(checkTendenciasPeriodicidad(4, 9, 6, 2).message).toMatch(/f\(1\) = 6/);
    expect(checkTendenciasPeriodicidad(6, 5, 6, 2).message).toMatch(/f\(2\)/);
    expect(checkTendenciasPeriodicidad(6, 9, 4, 2).message).toMatch(/f\(3\) = 6/);
    expect(checkTendenciasPeriodicidad(6, 9, 6, 5).message).toMatch(/f\(0\) = 2/);

    expect(checkExpresionAnalitica(6, 4, 3, 2).ok).toBe(true);
    expect(checkExpresionAnalitica(3, 4, 3, 2).message).toMatch(/12 : 2 = 6/);
    expect(checkExpresionAnalitica(6, 5, 3, 2).message).toMatch(/12 : 3 = 4/);
    expect(checkExpresionAnalitica(6, 4, 4, 2).message).toMatch(/12 : 4 = 3/);
    expect(checkExpresionAnalitica(6, 4, 3, 4).message).toMatch(/12 : 6 = 2/);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n3e-36", T36],
      ["n3e-37", T37],
      ["n3e-38", T38],
      ["n3e-39", T39],
      ["n3e-40", T40],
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
      ["n3e-36", T36],
      ["n3e-37", T37],
      ["n3e-38", T38],
      ["n3e-39", T39],
      ["n3e-40", T40],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
