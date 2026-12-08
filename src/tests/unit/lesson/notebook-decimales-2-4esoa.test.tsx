import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A13, { checkErrorBounds } from "@/components/lesson/notebook/eso4a/A13ErroresAbsolutoRelativo";
import A14, { checkNotacion4Eso, mantissaAt } from "@/components/lesson/notebook/eso4a/A14NotacionCientifica";
import A15, { checkOperacionesNotacion } from "@/components/lesson/notebook/eso4a/A15OperacionesNotacion";
import A16, { checkBallenaYVirus } from "@/components/lesson/notebook/eso4a/A16ProblemasNotacion";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("4.º ESO A · 02 Números decimales (lecciones 5–8)", () => {
  it("las cuatro últimas lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("errores-absoluto-relativo-4eso")).toBe("n4a-13");
    expect(notebookTopicForLesson("notacion-cientifica-4eso")).toBe("n4a-14");
    expect(notebookTopicForLesson("operaciones-notacion-cientifica-4eso")).toBe("n4a-15");
    expect(notebookTopicForLesson("problemas-decimales-notacion-4eso")).toBe("n4a-16");
  });

  it("validadores puros de los cuatro retos", () => {
    expect(checkErrorBounds(50000, 0.25).ok).toBe(true);
    expect(checkErrorBounds(20000, 0.25).message).toMatch(/50 000/);
    expect(checkErrorBounds(50000, 0.1).message).toMatch(/0,25/);

    expect(mantissaAt([2, 6, 3, 0, 0, 0, 0, 0, 0], 0)).toBe("2,63");
    expect(checkNotacion4Eso(0, 8, -28).ok).toBe(true);
    expect(checkNotacion4Eso(2, 8, -28).message).toMatch(/2,63/);
    expect(checkNotacion4Eso(0, 6, -28).message).toMatch(/8/);
    expect(checkNotacion4Eso(0, 8, -34).message).toMatch(/−28/);
    expect(checkNotacion4Eso(0, 8, -31).message).toMatch(/−28/);

    expect(checkOperacionesNotacion(3.75, 10, 6.5, -3).ok).toBe(true);
    expect(checkOperacionesNotacion(2.0, 10, 6.5, -3).message).toMatch(/3,75/);
    expect(checkOperacionesNotacion(3.75, 6, 6.5, -3).message).toMatch(/10/);
    expect(checkOperacionesNotacion(3.75, 8, 6.5, -3).message).toMatch(/10/);
    expect(checkOperacionesNotacion(3.75, 10, 6.5, -7).message).toMatch(/10⁻³/);
    expect(checkOperacionesNotacion(3.75, 10, 6.5, -4).message).toMatch(/−3/);
    expect(checkOperacionesNotacion(3.75, 10, 1.5, -3).message).toMatch(/6,5/);

    expect(checkBallenaYVirus(0, 8, 26).ok).toBe(true);
    expect(checkBallenaYVirus(2, 8, 26).message).toMatch(/1,38/);
    expect(checkBallenaYVirus(0, 6, 26).message).toMatch(/10⁸/);
    expect(checkBallenaYVirus(0, 8, -10).message).toMatch(/26/);
    expect(checkBallenaYVirus(0, 8, 10).message).toMatch(/26/);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n4a-13", A13],
      ["n4a-14", A14],
      ["n4a-15", A15],
      ["n4a-16", A16],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    openAt("n4a-13", 3);
    render(<A13 />);
    fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
    expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
  });
});
