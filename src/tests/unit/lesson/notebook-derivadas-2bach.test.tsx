import { cleanup, render, screen } from "@testing-library/react";
import { createElement, type ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import D06, { checkCircleTangent, snapToCircle } from "@/components/lesson/notebook/derivadas-2bach/D06LogaritmicaImplicita";
import D07, { checkNormal } from "@/components/lesson/notebook/derivadas-2bach/D07TangenteNormal";
import D08, { checkMeanValue } from "@/components/lesson/notebook/derivadas-2bach/D08RolleLagrange";
import D09, { checkPlug } from "@/components/lesson/notebook/derivadas-2bach/D09Lhopital";
import D11, { checkInflections } from "@/components/lesson/notebook/derivadas-2bach/D11Curvatura";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

describe("Derivadas 2.º Bachillerato", () => {
  it("las lecciones de repaso abren las libretas de 1.º", () => {
    expect(notebookTopicForLesson("derivabilidad-2bach")).toBe("d1b-04");
    expect(notebookTopicForLesson("regla-cadena-2bach")).toBe("d1b-07");
    expect(notebookTopicForLesson("derivacion-logaritmica-implicita-2bach")).toBe("d2b-06");
    expect(notebookTopicForLesson("tangente-normal-2bach")).toBe("d2b-07");
    expect(notebookTopicForLesson("crecimiento-extremos-2bach")).toBe("d1b-14");
    expect(notebookTopicForLesson("optimizacion-2bach")).toBe("d1b-15");
    expect(notebookTopicForLesson("lhopital-2bach")).toBe("d2b-09");
  });

  it("P se ajusta a la circunferencia de radio 5", () => {
    expect(snapToCircle(3.1, 1)).toEqual([3, 4]);
    expect(snapToCircle(-3, -2)).toEqual([-3, -4]);
    expect(snapToCircle(7, 1)).toEqual([5, 0]);
  });

  it("reto implícito: tangente paralela a y = 3x/4 en (−3, 4) y (3, −4)", () => {
    expect(checkCircleTangent([-3, 4]).ok).toBe(true);
    expect(checkCircleTangent([3, -4]).ok).toBe(true);
    expect(checkCircleTangent([4, 3]).ok).toBe(false);
    expect(checkCircleTangent([4, 3]).message).toMatch(/signos distintos/);
    expect(checkCircleTangent([-1, 4.899]).message).toMatch(/Aleja/);
    expect(checkCircleTangent([-4, 3]).message).toMatch(/Acerca/);
    expect(checkCircleTangent([5, 0]).message).toMatch(/vertical/);
  });

  it("reto de la normal: pasa por (3, 0) solo en P = (1, 1)", () => {
    expect(checkNormal(1).ok).toBe(true);
    expect(checkNormal(0.4).ok).toBe(false);
    expect(checkNormal(0.4).message).toMatch(/derecha/);
    expect(checkNormal(1.2).message).toMatch(/izquierda/);
    expect(checkNormal(0).message).toMatch(/eje y/);
    expect(checkNormal(-1).message).toMatch(/derecha/);
  });

  it("reto del valor medio: c = 1 en (−1, 2)", () => {
    expect(checkMeanValue(1).ok).toBe(true);
    expect(checkMeanValue(-0.5).ok).toBe(false);
    expect(checkMeanValue(-0.5).message).toMatch(/derecha/);
    expect(checkMeanValue(1.5).message).toMatch(/izquierda/);
  });

  it("reto de L'Hôpital: el tapón va a 1/2", () => {
    expect(checkPlug(0.5).ok).toBe(true);
    expect(checkPlug(1.2).ok).toBe(false);
    expect(checkPlug(1.2).message).toMatch(/encima/);
    expect(checkPlug(0.25).message).toMatch(/debajo/);
  });

  it("reto de curvatura: inflexiones en 0 y 2, en cualquier orden", () => {
    expect(checkInflections([0, 2]).ok).toBe(true);
    expect(checkInflections([2, 0]).ok).toBe(true);
    expect(checkInflections([-0.6, 3]).ok).toBe(false);
    expect(checkInflections([0, 3]).message).toMatch(/mínimo/);
    expect(checkInflections([2, 2]).message).toMatch(/mismo sitio/);
    expect(checkInflections([0, 1]).message).toMatch(/cóncava/);
  });

  const LESSONS: [string, string, ComponentType][] = [
    ["Logarítmica e implícita", "d2b-06", D06],
    ["Tangente y normal", "d2b-07", D07],
    ["Rolle y valor medio", "d2b-08", D08],
    ["L'Hôpital", "d2b-09", D09],
    ["Curvatura", "d2b-11", D11],
  ];
  it.each(LESSONS)("%s: el reto se resuelve sin teclear", (_, id, Lesson) => {
    localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page: 3, visited: [3] }));
    render(createElement(Lesson));
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
  });
});
