import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A45, { checkCubicProductRoots } from "@/components/lesson/notebook/eso4a/A45SegundoGradoIncompletas";
import A46, { checkRightTriangleProblem } from "@/components/lesson/notebook/eso4a/A46ProblemasSegundoGrado";
import A47, {
  applyIrrationalStep,
  checkIrrationalSolve,
  INITIAL_IRRATIONAL_SOLVE,
  toggleCandidateStatus,
} from "@/components/lesson/notebook/eso4a/A47OtrasEcuaciones";
import A48, { checkInequalityRay } from "@/components/lesson/notebook/eso4a/A48Inecuaciones";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 06 Ecuaciones e inecuaciones (lecciones 5–8)", () => {
  it("las cuatro últimas lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("ecuaciones-incompletas-producto-cero-4eso")).toBe("n4a-45");
    expect(notebookTopicForLesson("problemas-segundo-grado-4eso")).toBe("n4a-46");
    expect(notebookTopicForLesson("otras-ecuaciones-4eso")).toBe("n4a-47");
    expect(notebookTopicForLesson("inecuaciones-4eso")).toBe("n4a-48");
  });

  it("validador puro A45: tres raíces de x³ − 4x = 0 sin repetición", () => {
    expect(checkCubicProductRoots(-2, 0, 2).ok).toBe(true);
    expect(checkCubicProductRoots(2, -2, 0).ok).toBe(true);
    expect(checkCubicProductRoots(-2, -2, 2).ok).toBe(false);
    expect(checkCubicProductRoots(-2, -2, 2).message).toMatch(/tres soluciones distintas/);
    expect(checkCubicProductRoots(-3, 0, 2).ok).toBe(false);
    expect(checkCubicProductRoots(-3, 0, 2).message).toMatch(/−15/);
  });

  it("validador puro A46: triángulo rectángulo de hipotenusa 10 cm y catetos con diferencia 2 cm", () => {
    expect(checkRightTriangleProblem(6, 8).ok).toBe(true);
    expect(checkRightTriangleProblem(8, 6).ok).toBe(true);
    expect(checkRightTriangleProblem(4, 5).ok).toBe(false);
    expect(checkRightTriangleProblem(4, 5).message).toMatch(/2 cm/);
    expect(checkRightTriangleProblem(3, 5).ok).toBe(false);
    expect(checkRightTriangleProblem(3, 5).message).toMatch(/5,83/);
  });

  it("validador puro A47: pasos de √(x + 6) = x y descarte de solución falsa", () => {
    let s = INITIAL_IRRATIONAL_SOLVE;
    expect(checkIrrationalSolve(s).ok).toBe(false);
    expect(checkIrrationalSolve(s).message).toMatch(/Elevar al cuadrado/);

    s = applyIrrationalStep(s, "square");
    expect(checkIrrationalSolve(s).message).toMatch(/x² − x − 6 = 0/);

    s = applyIrrationalStep(s, "rearrange");
    expect(checkIrrationalSolve(s).message).toMatch(/Factoriza/);

    s = applyIrrationalStep(s, "factor");
    expect(checkIrrationalSolve(s).message).toMatch(/falsa/);

    s = toggleCandidateStatus(toggleCandidateStatus(s, "neg2"), "neg2");
    expect(checkIrrationalSolve(s).message).toMatch(/x = 3/);

    s = toggleCandidateStatus(s, "pos3");
    expect(checkIrrationalSolve(s).ok).toBe(true);
  });

  it("validador puro A48: semirrecta de −2x + 1 > −5", () => {
    expect(checkInequalityRay(3, false, "left").ok).toBe(true);
    expect(checkInequalityRay(1, true, "right").ok).toBe(false);
    expect(checkInequalityRay(1, true, "right").message).toMatch(/−5/);
    expect(checkInequalityRay(3, true, "right").message).toMatch(/vacío/);
    expect(checkInequalityRay(3, false, "right").message).toMatch(/izquierda/);
  });

  it("las cuatro hojas de reto carecen de textbox y muestran corrección negativa inicial", () => {
    for (const [id, Lesson] of [
      ["n4a-45", A45],
      ["n4a-46", A46],
      ["n4a-47", A47],
      ["n4a-48", A48],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      const checkBtn = screen.getByRole("button", { name: "Comprobar construcción" });
      expect(checkBtn).toBeInTheDocument();
      fireEvent.click(checkBtn);
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("las cuatro lecciones renderizan sus tres páginas de teoría sin errores", () => {
    for (const [id, Lesson] of [
      ["n4a-45", A45],
      ["n4a-46", A46],
      ["n4a-47", A47],
      ["n4a-48", A48],
    ] as const) {
      for (const p of [0, 1, 2]) {
        openAt(id, p);
        render(<Lesson />);
        expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
        cleanup();
      }
    }
  });

  it("A47 se resuelve manipulando pasos y clasificando la solución falsa y la válida", () => {
    openAt("n4a-47", 3);
    render(<A47 />);
    fireEvent.click(screen.getByRole("button", { name: "Elevar al cuadrado" }));
    fireEvent.click(screen.getByRole("button", { name: "Agrupar en un miembro" }));
    fireEvent.click(screen.getByRole("button", { name: "Factorizar" }));
    fireEvent.click(screen.getByRole("button", { name: /x = −2:/ }));
    fireEvent.click(screen.getByRole("button", { name: /x = −2:/ }));
    fireEvent.click(screen.getByRole("button", { name: /x = 3:/ }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });

  it("A48 se resuelve moviendo la frontera B con teclado y ajustando extremo y sentido", () => {
    openAt("n4a-48", 3);
    render(<A48 />);
    const handle = screen.getByRole("button", { name: "Frontera B" });
    // Desde x = 1 con paso 0,5, cuatro pulsaciones de ArrowRight llevan a x = 3
    for (let i = 0; i < 4; i += 1) {
      fireEvent.keyDown(handle, { key: "ArrowRight" });
    }
    fireEvent.click(screen.getByRole("button", { name: "Extremo: lleno (●)" }));
    fireEvent.click(screen.getByRole("button", { name: "Sentido: derecha (→)" }));
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "true");
  });
});
