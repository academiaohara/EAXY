import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E66, { checkVariables } from "@/components/lesson/notebook/eso2/E66PoblacionVariables";
import E67, { checkSectorChart } from "@/components/lesson/notebook/eso2/E67GraficosEstadisticos";
import E68, { checkCentralTendency } from "@/components/lesson/notebook/eso2/E68MediaMedianaModa";
import E69, { checkDispersion } from "@/components/lesson/notebook/eso2/E69Dispersion";
import E70, { checkBoxPlot } from "@/components/lesson/notebook/eso2/E70CuartilesCaja";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · 12 Estadística", () => {
  it("las cinco lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("poblacion-variables-2eso")).toBe("n2e-66");
    expect(notebookTopicForLesson("graficos-estadisticos-2eso")).toBe("n2e-67");
    expect(notebookTopicForLesson("media-mediana-moda-2eso")).toBe("n2e-68");
    expect(notebookTopicForLesson("dispersion-2eso")).toBe("n2e-69");
    expect(notebookTopicForLesson("cuartiles-2eso")).toBe("n2e-70");
  });

  it("validadores puros de los cinco retos", () => {
    expect(
      checkVariables(["cualitativa", "discreta", "continua", "discreta", "continua", "cualitativa"]).ok,
    ).toBe(true);
    expect(
      checkVariables(["cualitativa", "none", "continua", "discreta", "continua", "cualitativa"]).message,
    ).toMatch(/Falta clasificar/);
    expect(
      checkVariables(["cualitativa", "discreta", "discreta", "discreta", "continua", "cualitativa"]).message,
    ).toMatch(/Estatura/);

    expect(checkSectorChart([135, 225, 315]).ok).toBe(true);
    expect(checkSectorChart([90, 180, 270]).message).toMatch(/135°/);
    expect(checkSectorChart([135, 225, 297]).message).toMatch(/amarillo/);

    expect(checkCentralTendency([5, 5, 6, 9, 10]).ok).toBe(true);
    expect(checkCentralTendency([2, 4, 6, 8, 10]).message).toMatch(/35/);
    expect(checkCentralTendency([5, 5, 7, 9, 9]).message).toMatch(/mediana/);
    expect(checkCentralTendency([4, 5, 6, 8, 12]).message).toMatch(/no hay moda/);
    expect(checkCentralTendency([5, 5, 6, 6, 13]).message).toMatch(/empate/);
    expect(checkCentralTendency([4, 6, 6, 9, 10]).message).toMatch(/moda actual es 6/);

    expect(checkDispersion([2, 4, 6, 8]).ok).toBe(true);
    expect(checkDispersion([5, 5, 5, 5]).message).toMatch(/recorrido actual es 0/);
    expect(checkDispersion([0, 5, 6, 9]).message).toMatch(/recorrido/);
    expect(checkDispersion([2, 3, 7, 8]).message).toMatch(/2,5/);
    expect(checkDispersion([4, 4, 6, 10]).message).toMatch(/media actual es 6/);

    expect(checkBoxPlot(4.5, 8.5, 12.5).ok).toBe(true);
    expect(checkBoxPlot(3, 8.5, 12.5).message).toMatch(/4,5/);
    expect(checkBoxPlot(4.5, 7, 12.5).message).toMatch(/8,5/);
    expect(checkBoxPlot(4.5, 8.5, 11).message).toMatch(/12,5/);
  });

  it("los cinco retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n2e-66", E66],
      ["n2e-67", E67],
      ["n2e-68", E68],
      ["n2e-69", E69],
      ["n2e-70", E70],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("ningún reto aprueba en su estado inicial sin manipular el dibujo", () => {
    for (const [id, Lesson] of [
      ["n2e-66", E66],
      ["n2e-67", E67],
      ["n2e-68", E68],
      ["n2e-69", E69],
      ["n2e-70", E70],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("las hojas de explicación se dibujan en todos sus pasos", () => {
    for (const [id, Lesson] of [
      ["n2e-66", E66],
      ["n2e-67", E67],
      ["n2e-68", E68],
      ["n2e-69", E69],
      ["n2e-70", E70],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        expect(container.querySelector("svg.nb-graph")).not.toBeNull();
        for (let k = 0; k < 2; k++) fireEvent.click(screen.getByRole("button", { name: "Paso siguiente" }));
        expect(container.querySelector("svg.nb-graph")).not.toBeNull();
        cleanup();
      }
    }
  });
});
