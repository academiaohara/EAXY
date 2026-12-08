import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T57, { checkPolyhedraEdges } from "@/components/lesson/notebook/eso3/T57Poliedros";
import T58, { checkTruncatedSolids } from "@/components/lesson/notebook/eso3/T58PoliedrosSemirregulares";
import T59, { checkPyramidTotalArea } from "@/components/lesson/notebook/eso3/T59AreaPoliedros";
import T60, { checkConeFrustum } from "@/components/lesson/notebook/eso3/T60AreaCilindroCono";
import T61, { checkSphereSection } from "@/components/lesson/notebook/eso3/T61AreaEsfera";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 10 Cuerpos geométricos (lecciones 1–5)", () => {
  it("las cinco primeras lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("poliedros-3eso")).toBe("n3e-57");
    expect(notebookTopicForLesson("poliedros-semirregulares-3eso")).toBe("n3e-58");
    expect(notebookTopicForLesson("area-poliedros-3eso")).toBe("n3e-59");
    expect(notebookTopicForLesson("area-cilindro-cono-3eso")).toBe("n3e-60");
    expect(notebookTopicForLesson("area-esfera-3eso")).toBe("n3e-61");
  });

  it("validadores puros de los cinco retos", () => {
    expect(checkPolyhedraEdges(4, 6).ok).toBe(true);
    expect(checkPolyhedraEdges(3, 6).ok).toBe(false);
    expect(checkPolyhedraEdges(3, 6).message).toMatch(/9 aristas/);
    expect(checkPolyhedraEdges(4, 4).ok).toBe(false);
    expect(checkPolyhedraEdges(4, 4).message).toMatch(/8 aristas/);

    expect(checkTruncatedSolids(3, 2).ok).toBe(true);
    expect(checkTruncatedSolids(0, 2).ok).toBe(false);
    expect(checkTruncatedSolids(2, 2).message).toMatch(/cuboctaedro/);
    expect(checkTruncatedSolids(3, 3).ok).toBe(false);
    expect(checkTruncatedSolids(3, 3).message).toMatch(/octaedro/);
    expect(checkTruncatedSolids(3, 1).message).toMatch(/no son regulares/);

    expect(checkPyramidTotalArea(6, 8).ok).toBe(true);
    expect(checkPyramidTotalArea(3, 8).ok).toBe(false);
    expect(checkPyramidTotalArea(3, 8).message).toMatch(/144 cm²/);
    expect(checkPyramidTotalArea(6, 5).ok).toBe(false);
    expect(checkPyramidTotalArea(6, 5).message).toMatch(/384 cm²/);

    expect(checkConeFrustum(3, 4).ok).toBe(true);
    expect(checkConeFrustum(5, 4).ok).toBe(false);
    expect(checkConeFrustum(5, 4).message).toMatch(/28,26 cm²/);
    expect(checkConeFrustum(3, 2).ok).toBe(false);
    expect(checkConeFrustum(3, 2).message).toMatch(/5 cm/);

    expect(checkSphereSection(10, 6).ok).toBe(true);
    expect(checkSphereSection(8, 6).ok).toBe(false);
    expect(checkSphereSection(8, 6).message).toMatch(/1256 cm²/);
    expect(checkSphereSection(10, 3).ok).toBe(false);
    expect(checkSphereSection(10, 3).message).toMatch(/251,2 cm²/);
  });

  it("los retos no tienen campos de texto y muestran el botón comprobar", () => {
    for (const [id, Lesson] of [
      ["n3e-57", T57],
      ["n3e-58", T58],
      ["n3e-59", T59],
      ["n3e-60", T60],
      ["n3e-61", T61],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra corrección negativa si la construcción aún no cumple el reto", () => {
    for (const [id, Lesson] of [
      ["n3e-57", T57],
      ["n3e-58", T58],
      ["n3e-59", T59],
      ["n3e-60", T60],
      ["n3e-61", T61],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
