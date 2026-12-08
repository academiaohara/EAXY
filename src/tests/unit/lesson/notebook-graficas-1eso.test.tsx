import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N61, { checkPoints } from "@/components/lesson/notebook/naturales-1eso/N61Coordenadas";
import N62, { checkMotos } from "@/components/lesson/notebook/naturales-1eso/N62InformacionPuntos";
import N63, { checkRide } from "@/components/lesson/notebook/naturales-1eso/N63InterpretarGraficas";
import N64, { checkFrequencies, freq, PETS, SIBLINGS } from "@/components/lesson/notebook/naturales-1eso/N64Distribuciones";
import N65, { checkStats, stats } from "@/components/lesson/notebook/naturales-1eso/N65MediaMedianaModa";
import N66, { checkPie } from "@/components/lesson/notebook/naturales-1eso/N66GraficosEstadisticos";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Tablas y gráficas", () => {
  it("las seis lecciones del tema abren su libreta", () => {
    const slugs = ["coordenadas-cartesianas", "informacion-puntos", "interpretacion-graficas", "distribuciones-estadisticas", "parametros-estadisticos", "graficos-estadisticos"];
    slugs.forEach((s, i) => expect(notebookTopicForLesson(`tablas-graficas-${s}`)).toBe(`n1e-${61 + i}`));
  });

  it("coordenadas y diagramas de puntos", () => {
    expect(checkPoints([[-3, 2], [0, -4], [5, 0]]).ok).toBe(true);
    expect(checkPoints([[2, -3], [0, -4], [5, 0]]).message).toMatch(/cambiado el orden/);
    expect(checkMotos([4, 7], [1, 3]).ok).toBe(true);
    expect(checkMotos([4, 7], [3, 3]).message).toMatch(/más barata/);
  });

  it("la ruta en bici", () => {
    expect(checkRide([15, 30, 30, 0]).ok).toBe(true);
    expect(checkRide([30, 30, 30, 0]).message).toMatch(/A las 1 h/);
    expect(checkRide([15, 30, 20, 0]).message).toMatch(/parado/);
  });

  it("frecuencias", () => {
    expect(freq(PETS)).toEqual([5, 8, 4, 2, 1]);
    expect(freq(SIBLINGS)).toEqual([3, 9, 5, 2, 1]);
    expect(checkFrequencies([3, 9, 5, 2, 1]).ok).toBe(true);
    expect(checkFrequencies([3, 8, 5, 2, 1]).message).toMatch(/suman 19/);
  });

  it("media, mediana y moda", () => {
    expect(stats([4, 6, 8, 8, 9]).mean).toBe(7);
    expect(stats([4, 6, 8, 8, 9, 10, 10, 10]).median).toBe(8.5);
    expect(stats([1, 5, 3, 1, 2, 6, 4, 1, 4, 3]).modes).toEqual([1]);
    expect(checkStats([4, 10, 5, 4, 7]).ok).toBe(true);
    expect(checkStats([2, 4, 6, 8, 10]).message).toMatch(/mediana es 6/);
    expect(checkStats([4, 4, 5, 8, 9]).ok).toBe(true);
    expect(checkStats([3, 3, 5, 9, 10]).message).toMatch(/moda es 3/);
  });

  it("diagrama de sectores", () => {
    expect(checkPie([144, 252, 324]).ok).toBe(true);
    expect(checkPie([90, 180, 270]).message).toMatch(/Fútbol ocupa 90°/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson, page] of [
      ["n1e-61", N61, 4],
      ["n1e-62", N62, 2],
      ["n1e-63", N63, 2],
      ["n1e-64", N64, 3],
      ["n1e-65", N65, 3],
      ["n1e-66", N66, 2],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });
});
