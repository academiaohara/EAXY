import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A41EcuacionesSoluciones, {
  INITIAL_TANTEO_4ESO,
  checkTanteoBounds4Eso,
} from "@/components/lesson/notebook/eso4a/A41EcuacionesSoluciones";
import A42EcuacionesPrimerGrado, {
  checkFirstDegree4Eso,
} from "@/components/lesson/notebook/eso4a/A42EcuacionesPrimerGrado";
import A43ProblemasPrimerGrado, {
  INITIAL_TICKETS_4ESO,
  checkTicketsProblem4Eso,
} from "@/components/lesson/notebook/eso4a/A43ProblemasPrimerGrado";
import A44SegundoGradoCompletas, {
  INITIAL_QUAD_4ESO,
  checkQuadraticDiscriminant4Eso,
} from "@/components/lesson/notebook/eso4a/A44SegundoGradoCompletas";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 06 Ecuaciones e inecuaciones (lecciones 1–4)", () => {
  it("las cuatro primeras lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("ecuaciones-soluciones-4eso")).toBe("n4a-41");
    expect(notebookTopicForLesson("ecuaciones-primer-grado-4eso")).toBe("n4a-42");
    expect(notebookTopicForLesson("problemas-primer-grado-4eso")).toBe("n4a-43");
    expect(notebookTopicForLesson("ecuaciones-segundo-grado-completas-4eso")).toBe("n4a-44");
  });

  it("validadores puros de las cuatro lecciones", () => {
    // A41: tanteo x⁴ = 2 000 entre 6,6 y 6,7
    expect(checkTanteoBounds4Eso(INITIAL_TANTEO_4ESO.a, INITIAL_TANTEO_4ESO.b).ok).toBe(false);
    expect(checkTanteoBounds4Eso(6.6, 6.7).ok).toBe(true);
    expect(checkTanteoBounds4Eso(6.8, 6.7).message).toMatch(/izquierda/);
    expect(checkTanteoBounds4Eso(6.7, 7.0).message).toMatch(/supera 2 000/);
    expect(checkTanteoBounds4Eso(6.2, 6.6).message).toMatch(/por debajo/);
    expect(checkTanteoBounds4Eso(6.5, 6.8).message).toMatch(/décimas consecutivas/);

    // A42: (x + 1)/4 − (2x − 3)/6 = 1/3 → m = 12, x = 5
    expect(checkFirstDegree4Eso(12, 5).ok).toBe(true);
    expect(checkFirstDegree4Eso(24, 5).message).toMatch(/mínimo común múltiplo/);
    expect(checkFirstDegree4Eso(6, 5).message).toMatch(/no elimina/);
    expect(checkFirstDegree4Eso(12, 2).message).toMatch(/en lugar de 4/);

    // A43: 50 entradas (8 € y 5 €) y 340 € → n8 = 30, n5 = 20
    expect(checkTicketsProblem4Eso(INITIAL_TICKETS_4ESO.n8, INITIAL_TICKETS_4ESO.n5).ok).toBe(false);
    expect(checkTicketsProblem4Eso(20, 20).message).toMatch(/50 entradas/);
    expect(checkTicketsProblem4Eso(25, 25).message).toMatch(/340 €/);
    expect(checkTicketsProblem4Eso(30, 20).ok).toBe(true);

    // A44: x² − 6x + c = 0 con Δ = 0 ⇒ c = 9 y raíz doble x = 3
    expect(checkQuadraticDiscriminant4Eso(INITIAL_QUAD_4ESO.c, INITIAL_QUAD_4ESO.r).ok).toBe(false);
    expect(checkQuadraticDiscriminant4Eso(6, 3).message).toMatch(/12 > 0/);
    expect(checkQuadraticDiscriminant4Eso(11, 3).message).toMatch(/−8 < 0/);
    expect(checkQuadraticDiscriminant4Eso(9, 1).message).toMatch(/tangencia/);
    expect(checkQuadraticDiscriminant4Eso(9, 3).ok).toBe(true);
  });

  it("los cuatro retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n4a-41", A41EcuacionesSoluciones],
      ["n4a-42", A42EcuacionesPrimerGrado],
      ["n4a-43", A43ProblemasPrimerGrado],
      ["n4a-44", A44SegundoGradoCompletas],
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
      ["n4a-41", A41EcuacionesSoluciones],
      ["n4a-42", A42EcuacionesPrimerGrado],
      ["n4a-43", A43ProblemasPrimerGrado],
      ["n4a-44", A44SegundoGradoCompletas],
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
      ["n4a-41", A41EcuacionesSoluciones],
      ["n4a-42", A42EcuacionesPrimerGrado],
      ["n4a-43", A43ProblemasPrimerGrado],
      ["n4a-44", A44SegundoGradoCompletas],
    ] as const) {
      openAt(id, 0);
      render(<Lesson />);
      expect(screen.getByLabelText(/4\.º de ESO A/)).toBeInTheDocument();
      cleanup();
    }
  });
});
