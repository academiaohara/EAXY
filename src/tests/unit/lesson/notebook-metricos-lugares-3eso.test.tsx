import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T48, { checkPitagoras3Eso } from "@/components/lesson/notebook/eso3/T48TeoremaPitagoras";
import T49, { checkChordDistance } from "@/components/lesson/notebook/eso3/T49AplicacionesPitagoras";
import T50, { checkLocusLamp } from "@/components/lesson/notebook/eso3/T50LugaresGeometricos";
import T51, { checkEllipseVertices } from "@/components/lesson/notebook/eso3/T51Conicas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 09 Problemas métricos en el plano (lecciones 1-4)", () => {
  it("las cuatro primeras lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("teorema-pitagoras-3eso")).toBe("n3e-48");
    expect(notebookTopicForLesson("aplicaciones-pitagoras-3eso")).toBe("n3e-49");
    expect(notebookTopicForLesson("lugares-geometricos-3eso")).toBe("n3e-50");
    expect(notebookTopicForLesson("conicas-3eso")).toBe("n3e-51");
  });

  it("validadores puros de los cuatro retos", () => {
    expect(checkPitagoras3Eso(0, 5).ok).toBe(true);
    expect(checkPitagoras3Eso(12, 5).ok).toBe(true);
    expect(checkPitagoras3Eso(3, 4).ok).toBe(false);
    expect(checkPitagoras3Eso(3, 4).message).toMatch(/obtusángulo/);
    expect(checkPitagoras3Eso(6, 7).ok).toBe(false);
    expect(checkPitagoras3Eso(6, 7).message).toMatch(/acutángulo/);
    expect(checkPitagoras3Eso(0, 4).ok).toBe(false);
    expect(checkPitagoras3Eso(0, 4).message).toMatch(/13/);

    expect(checkChordDistance(6).ok).toBe(true);
    expect(checkChordDistance(2).ok).toBe(false);
    expect(checkChordDistance(2).message).toMatch(/Aleja/);
    expect(checkChordDistance(8).ok).toBe(false);
    expect(checkChordDistance(8).message).toMatch(/Acerca/);

    expect(checkLocusLamp(0, 4).ok).toBe(true);
    expect(checkLocusLamp(0, -4).ok).toBe(true);
    expect(checkLocusLamp(2, 2).ok).toBe(false);
    expect(checkLocusLamp(2, 2).message).toMatch(/mediatriz/);
    expect(checkLocusLamp(0, 2).ok).toBe(false);
    expect(checkLocusLamp(0, 2).message).toMatch(/Aléjala/);
    expect(checkLocusLamp(0, 5).ok).toBe(false);
    expect(checkLocusLamp(0, 5).message).toMatch(/Acércala/);

    expect(checkEllipseVertices(0, 4, 5, 0).ok).toBe(true);
    expect(checkEllipseVertices(-5, 0, 0, -4).ok).toBe(true);
    expect(checkEllipseVertices(0, 2, 5, 0).ok).toBe(false);
    expect(checkEllipseVertices(0, 2, 5, 0).message).toMatch(/dentro/);
    expect(checkEllipseVertices(0, 4, 6, 0).ok).toBe(false);
    expect(checkEllipseVertices(0, 4, 6, 0).message).toMatch(/fuera/);
    expect(checkEllipseVertices(0, 4, 0, -4).ok).toBe(false);
    expect(checkEllipseVertices(0, 4, 0, -4).message).toMatch(/mismo eje/);
  });

  it("los retos se resuelven manipulando el dibujo sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n3e-48", T48],
      ["n3e-49", T49],
      ["n3e-50", T50],
      ["n3e-51", T51],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra corrección negativa si la construcción inicial aún no cumple el reto", () => {
    for (const [id, Lesson] of [
      ["n3e-48", T48],
      ["n3e-49", T49],
      ["n3e-50", T50],
      ["n3e-51", T51],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
