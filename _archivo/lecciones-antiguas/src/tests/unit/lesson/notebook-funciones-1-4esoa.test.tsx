import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A57FuncionConcepto, {
  INITIAL_CONCEPTO_4ESO,
  checkFuncionConcepto4Eso,
} from "@/components/lesson/notebook/eso4a/A57FuncionConcepto";
import A58FuncionFormas, {
  INITIAL_FORMAS_4ESO,
  checkFormasFuncion4Eso,
} from "@/components/lesson/notebook/eso4a/A58FuncionFormas";
import A59FuncionTablaGrafica, {
  INITIAL_TABLA_4ESO,
  checkTablaParabola4Eso,
} from "@/components/lesson/notebook/eso4a/A59FuncionTablaGrafica";
import A60FuncionContinuidad, {
  INITIAL_CONTINUIDAD_4ESO,
  checkContinuidad4Eso,
} from "@/components/lesson/notebook/eso4a/A60FuncionContinuidad";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 08 Funciones y características (lecciones 1–4)", () => {
  it("las cuatro primeras lecciones del tema y sus gemelas de 4.º B abren su libreta", () => {
    expect(notebookTopicForLesson("funcion-concepto-4eso")).toBe("n4a-57");
    expect(notebookTopicForLesson("funcion-formas-4eso")).toBe("n4a-58");
    expect(notebookTopicForLesson("funcion-tabla-grafica-4eso")).toBe("n4a-59");
    expect(notebookTopicForLesson("funcion-continuidad-4eso")).toBe("n4a-60");
    expect(notebookTopicForLesson("funcion-concepto-4esob")).toBe("n4a-57");
    expect(notebookTopicForLesson("funcion-formas-4esob")).toBe("n4a-58");
    expect(notebookTopicForLesson("funcion-tabla-grafica-4esob")).toBe("n4a-59");
    expect(notebookTopicForLesson("funcion-continuidad-4esob")).toBe("n4a-60");
  });

  it("validadores puros de las cuatro lecciones", () => {
    // A57: función con dominio [1, 8], recorrido [1, 6] y máximo en (4, 6)
    expect(
      checkFuncionConcepto4Eso(
        INITIAL_CONCEPTO_4ESO.ax,
        INITIAL_CONCEPTO_4ESO.ay,
        INITIAL_CONCEPTO_4ESO.bx,
        INITIAL_CONCEPTO_4ESO.by,
        INITIAL_CONCEPTO_4ESO.cx,
        INITIAL_CONCEPTO_4ESO.cy,
        INITIAL_CONCEPTO_4ESO.dx,
        INITIAL_CONCEPTO_4ESO.dy,
      ).ok,
    ).toBe(false);
    expect(checkFuncionConcepto4Eso(2, 1, 2, 6, 4, 6, 8, 3).message).toMatch(/vertical/);
    expect(checkFuncionConcepto4Eso(2, 1, 4, 6, 6, 3, 8, 4).message).toMatch(/\[1, 8\]/);
    expect(checkFuncionConcepto4Eso(1, 2, 4, 6, 6, 3, 8, 4).message).toMatch(/\[1, 6\]/);
    expect(checkFuncionConcepto4Eso(1, 1, 3, 6, 6, 3, 8, 4).message).toMatch(/\(4, 6\)/);
    expect(checkFuncionConcepto4Eso(1, 1, 4, 6, 6, 3, 8, 4).ok).toBe(true);

    // A58: tarifa por tramos (0, 2), (2, 2), (6, 6), (10, 8)
    expect(
      checkFormasFuncion4Eso(
        INITIAL_FORMAS_4ESO.y0,
        INITIAL_FORMAS_4ESO.y2,
        INITIAL_FORMAS_4ESO.y6,
        INITIAL_FORMAS_4ESO.y10,
      ).ok,
    ).toBe(false);
    expect(checkFormasFuncion4Eso(1, 2, 6, 8).message).toMatch(/x = 0/);
    expect(checkFormasFuncion4Eso(2, 4, 6, 8).message).toMatch(/Hasta 2 km/);
    expect(checkFormasFuncion4Eso(2, 2, 5, 8).message).toMatch(/2 km y 6 km/);
    expect(checkFormasFuncion4Eso(2, 2, 6, 9).message).toMatch(/6 km y 10 km/);
    expect(checkFormasFuncion4Eso(2, 2, 6, 8).ok).toBe(true);

    // A59: y = x² − 4x en x = 0..4 → (0, −3, −4, −3, 0)
    expect(
      checkTablaParabola4Eso(
        INITIAL_TABLA_4ESO.y0,
        INITIAL_TABLA_4ESO.y1,
        INITIAL_TABLA_4ESO.y2,
        INITIAL_TABLA_4ESO.y3,
        INITIAL_TABLA_4ESO.y4,
      ).ok,
    ).toBe(false);
    expect(checkTablaParabola4Eso(1, -3, -4, -3, 0).message).toMatch(/x = 0/);
    expect(checkTablaParabola4Eso(0, -2, -4, -3, 0).message).toMatch(/x = 1/);
    expect(checkTablaParabola4Eso(0, -3, -2, -3, 0).message).toMatch(/x = 2/);
    expect(checkTablaParabola4Eso(0, -3, -4, -3, 0).ok).toBe(true);

    // A60: hueco en (2, 3), continuidad en x = 2 con h2 = 3 y salto ascendente de 2 en x = 5 (y5 = 5)
    expect(
      checkContinuidad4Eso(
        INITIAL_CONTINUIDAD_4ESO.dot2,
        INITIAL_CONTINUIDAD_4ESO.h2,
        INITIAL_CONTINUIDAD_4ESO.y5,
      ).ok,
    ).toBe(false);
    expect(checkContinuidad4Eso(5, 3, 5).message).toMatch(/hueco/);
    expect(checkContinuidad4Eso(3, 1, 5).message).toMatch(/continua en x = 2/);
    expect(checkContinuidad4Eso(3, 3, 2).message).toMatch(/salto ascendente/);
    expect(checkContinuidad4Eso(3, 3, 5).ok).toBe(true);
  });

  it("los cuatro retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n4a-57", A57FuncionConcepto],
      ["n4a-58", A58FuncionFormas],
      ["n4a-59", A59FuncionTablaGrafica],
      ["n4a-60", A60FuncionContinuidad],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra corrección negativa si el reto no está resuelto", () => {
    for (const [id, Lesson] of [
      ["n4a-57", A57FuncionConcepto],
      ["n4a-58", A58FuncionFormas],
      ["n4a-59", A59FuncionTablaGrafica],
      ["n4a-60", A60FuncionContinuidad],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("las cuatro lecciones muestran nivel 4.º de ESO A y renderizan las hojas de teoría", () => {
    for (const [id, Lesson] of [
      ["n4a-57", A57FuncionConcepto],
      ["n4a-58", A58FuncionFormas],
      ["n4a-59", A59FuncionTablaGrafica],
      ["n4a-60", A60FuncionContinuidad],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByLabelText(/4\.º de ESO A/)).toBeInTheDocument();
        cleanup();
      }
    }
  });
});
