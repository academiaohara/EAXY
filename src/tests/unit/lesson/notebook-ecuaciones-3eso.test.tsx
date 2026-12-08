import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import T25, { checkEquationSolutions } from "@/components/lesson/notebook/eso3/T25EcuacionesSoluciones";
import T26, { checkFirstDegree } from "@/components/lesson/notebook/eso3/T26EcuacionesPrimerGrado";
import T27, { checkDenominators3Eso } from "@/components/lesson/notebook/eso3/T27EcuacionesDenominadores";
import T28, { checkQuadraticRoots } from "@/components/lesson/notebook/eso3/T28EcuacionesSegundoGrado";
import T29, { checkIncompleteParabola } from "@/components/lesson/notebook/eso3/T29EcuacionesIncompletas";
import T30, { checkRectAreaProblem } from "@/components/lesson/notebook/eso3/T30ProblemasEcuaciones";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("3.º ESO · 05 Ecuaciones", () => {
  it("las seis lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("ecuaciones-soluciones-3eso")).toBe("n3e-25");
    expect(notebookTopicForLesson("ecuaciones-primer-grado-3eso")).toBe("n3e-26");
    expect(notebookTopicForLesson("ecuaciones-denominadores-3eso")).toBe("n3e-27");
    expect(notebookTopicForLesson("ecuaciones-segundo-grado-3eso")).toBe("n3e-28");
    expect(notebookTopicForLesson("ecuaciones-incompletas-3eso")).toBe("n3e-29");
    expect(notebookTopicForLesson("problemas-ecuaciones-3eso")).toBe("n3e-30");
  });

  it("validadores puros de los seis retos", () => {
    expect(checkEquationSolutions(2, 3).ok).toBe(true);
    expect(checkEquationSolutions(3, 2).ok).toBe(true);
    expect(checkEquationSolutions(2, 2).ok).toBe(false);
    expect(checkEquationSolutions(2, 2).message).toMatch(/distintas/);
    expect(checkEquationSolutions(1, 3).message).toMatch(/2/);

    expect(checkFirstDegree({ expanded: true, reduced: true, lx: 1, lc: 0, rx: 0, rc: 3 }).ok).toBe(true);
    expect(checkFirstDegree({ expanded: false, reduced: false, lx: 2, lc: -6, rx: 1, rc: -3 }).message).toMatch(/paréntesis/);
    expect(checkFirstDegree({ expanded: true, reduced: false, lx: 2, lc: -6, rx: 1, rc: -3 }).message).toMatch(/Reduce/);
    expect(checkFirstDegree({ expanded: true, reduced: true, lx: 2, lc: -6, rx: 1, rc: -3 }).message).toMatch(/ambos lados/);
    expect(checkFirstDegree({ expanded: true, reduced: true, lx: 1, lc: -6, rx: 0, rc: -3 }).message).toMatch(/−6/);

    expect(checkDenominators3Eso(6, 7).ok).toBe(true);
    expect(checkDenominators3Eso(12, 7).message).toMatch(/mínimo común múltiplo/);
    expect(checkDenominators3Eso(3, 7).message).toMatch(/no elimina/);
    expect(checkDenominators3Eso(6, 2).message).toMatch(/7/);

    expect(checkQuadraticRoots(-1, 5).ok).toBe(true);
    expect(checkQuadraticRoots(5, -1).ok).toBe(true);
    expect(checkQuadraticRoots(1, 1).message).toMatch(/36/);
    expect(checkQuadraticRoots(0, 5).message).toMatch(/−5/);

    expect(checkIncompleteParabola(2, -4).ok).toBe(true);
    expect(checkIncompleteParabola(0, -1).message).toMatch(/−1/);
    expect(checkIncompleteParabola(1, -1).message).toMatch(/x = 2/);

    expect(checkRectAreaProblem(5, 8).ok).toBe(true);
    expect(checkRectAreaProblem(4, 6).message).toMatch(/3 cm más/);
    expect(checkRectAreaProblem(4, 7).message).toMatch(/28 cm²/);
  });

  it("los retos no tienen campos de texto y muestran el botón comprobar", () => {
    for (const [id, Lesson] of [
      ["n3e-25", T25],
      ["n3e-26", T26],
      ["n3e-27", T27],
      ["n3e-28", T28],
      ["n3e-29", T29],
      ["n3e-30", T30],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("T26 permite resolver 4(x − 1) − 2(x + 1) = x − 3 manipulando las operaciones paso a paso", () => {
    openAt("n3e-26", 3);
    render(<T26 />);
    fireEvent.click(screen.getByRole("button", { name: "Quitar paréntesis" }));
    fireEvent.click(screen.getByRole("button", { name: "Reducir términos semejantes" }));
    fireEvent.click(screen.getByRole("button", { name: "Restar x en ambos lados" }));
    fireEvent.click(screen.getByRole("button", { name: "Sumar 6 en ambos lados" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("el botón comprobar muestra corrección negativa si la construcción aún no cumple el reto", () => {
    openAt("n3e-28", 3);
    render(<T28 />);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });
});
