import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import N43, { checkPerpendicular } from "@/components/lesson/notebook/naturales-1eso/N43Rectas";
import N44, { checkEquidistant } from "@/components/lesson/notebook/naturales-1eso/N44MediatrizBisectriz";
import N45, { checkComplement } from "@/components/lesson/notebook/naturales-1eso/N45Angulos";
import N46, { checkEqualAngles } from "@/components/lesson/notebook/naturales-1eso/N46Paralelas";
import N47, { checkAngle } from "@/components/lesson/notebook/naturales-1eso/N47MedidaAngulos";
import N48, { checkPolygon, interior } from "@/components/lesson/notebook/naturales-1eso/N48Poligonos";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);
const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("1.º ESO · Rectas y ángulos", () => {
  it("las seis lecciones del tema abren su libreta", () => {
    for (const [slug, id] of [
      ["rectas-y-angulos-rectas", "n1e-43"],
      ["rectas-y-angulos-mediatriz-bisectriz", "n1e-44"],
      ["rectas-y-angulos-angulos", "n1e-45"],
      ["rectas-y-angulos-paralelas", "n1e-46"],
      ["rectas-y-angulos-medida", "n1e-47"],
      ["rectas-y-angulos-poligonos", "n1e-48"],
    ])
      expect(notebookTopicForLesson(slug!)).toBe(id);
  });

  it("retos de rectas, mediatriz y ángulos", () => {
    expect(checkPerpendicular(90).ok).toBe(true);
    expect(checkPerpendicular(0).message).toMatch(/coinciden/);
    expect(checkPerpendicular(45).message).toMatch(/secantes/);
    expect(checkEquidistant(5, 6).ok).toBe(true);
    expect(checkEquidistant(5, 3).message).toMatch(/punto medio/);
    expect(checkEquidistant(3, 6).message).toMatch(/más cerca de A/);
    expect(checkComplement(64).ok).toBe(true);
    expect(checkComplement(154).message).toMatch(/suplementario/);
  });

  it("paralelas, minutos y polígonos", () => {
    const on = (ids: number[]) => Array.from({ length: 8 }, (_, i) => ids.includes(i));
    expect(checkEqualAngles(on([0, 2, 4, 6])).ok).toBe(true);
    expect(checkEqualAngles(on([0, 1, 2, 4, 6])).message).toMatch(/115°/);
    expect(checkEqualAngles(on([0, 2])).message).toMatch(/faltan 2/);
    expect(checkAngle(62, 15).ok).toBe(true);
    expect(checkAngle(61, 75).ok).toBe(false);
    expect(interior(6)).toBe(120);
    expect(checkPolygon(9).ok).toBe(true);
    expect(checkPolygon(8).message).toMatch(/135°.*faltan/);
  });

  it("los retos se resuelven sin teclear", () => {
    for (const [id, Lesson, page] of [
      ["n1e-43", N43, 3],
      ["n1e-44", N44, 3],
      ["n1e-45", N45, 3],
      ["n1e-46", N46, 2],
      ["n1e-48", N48, 3],
    ] as const) {
      openAt(id, page);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
    openAt("n1e-47", 4);
    render(<N47 />);
    fireEvent.click(screen.getByRole("button", { name: "Cambiar 60′ por 1°" }));
    fireEvent.click(screen.getByRole("button", { name: "Cambiar 60′ por 1°" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByText(/Conseguido: 60° 135′ = 62° 15′/)).toBeInTheDocument();
  });
});
