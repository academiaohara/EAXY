import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import E41, { checkPitagorasReto } from "@/components/lesson/notebook/eso2/E41TeoremaPitagoras";
import E42, { checkLadderChallenge } from "@/components/lesson/notebook/eso2/E42AplicacionesPitagoras";
import E43, { checkSimilarRectangle } from "@/components/lesson/notebook/eso2/E43FigurasSemejantes";
import E44, { checkTalesTree } from "@/components/lesson/notebook/eso2/E44TeoremaTales";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

describe("2.º ESO · 08 Teorema de Pitágoras y semejanza", () => {
  it("las cuatro lecciones del tema abren su libreta", () => {
    expect(notebookTopicForLesson("teorema-pitagoras-2eso")).toBe("n2e-41");
    expect(notebookTopicForLesson("aplicaciones-pitagoras-2eso")).toBe("n2e-42");
    expect(notebookTopicForLesson("figuras-semejantes-2eso")).toBe("n2e-43");
    expect(notebookTopicForLesson("teorema-tales-2eso")).toBe("n2e-44");
  });

  it("validadores puros de los cuatro retos", () => {
    expect(checkPitagorasReto(6, 8).ok).toBe(true);
    expect(checkPitagorasReto(8, 6).ok).toBe(true);
    expect(checkPitagorasReto(3, 4).ok).toBe(false);
    expect(checkPitagorasReto(3, 4).message).toMatch(/100/);
    expect(checkPitagorasReto(5, Math.sqrt(75)).ok).toBe(false);
    expect(checkPitagorasReto(5, Math.sqrt(75)).message).toMatch(/24/);

    expect(checkLadderChallenge(3).ok).toBe(true);
    expect(checkLadderChallenge(4).ok).toBe(false);
    expect(checkLadderChallenge(4).message).toMatch(/3 m/);
    expect(checkLadderChallenge(2).ok).toBe(false);
    expect(checkLadderChallenge(2).message).toMatch(/4,58/);

    expect(checkSimilarRectangle(6, 4).ok).toBe(true);
    expect(checkSimilarRectangle(6, 2).ok).toBe(false);
    expect(checkSimilarRectangle(6, 2).message).toMatch(/semejante/);
    expect(checkSimilarRectangle(3, 2).ok).toBe(false);
    expect(checkSimilarRectangle(3, 2).message).toMatch(/24/);

    expect(checkTalesTree(8).ok).toBe(true);
    expect(checkTalesTree(4).ok).toBe(false);
    expect(checkTalesTree(4).message).toMatch(/Sube/);
    expect(checkTalesTree(10).ok).toBe(false);
    expect(checkTalesTree(10).message).toMatch(/Baja/);
  });

  it("los retos se resuelven manipulando el dibujo y sin campos de texto", () => {
    for (const [id, Lesson] of [
      ["n2e-41", E41],
      ["n2e-42", E42],
      ["n2e-43", E43],
      ["n2e-44", E44],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      expect(screen.getByRole("button", { name: "Comprobar construcción" })).toBeInTheDocument();
      cleanup();
    }
  });

  it("las hojas de explicación dibujan todos sus pasos sin cajas de texto", () => {
    for (const [id, Lesson] of [
      ["n2e-41", E41],
      ["n2e-42", E42],
      ["n2e-43", E43],
      ["n2e-44", E44],
    ] as const) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        const { container } = render(<Lesson />);
        for (let beat = 0; beat < 3; beat++) {
          expect(container.querySelector("svg.nb-graph")).not.toBeNull();
          const next = screen.queryByRole("button", { name: "Paso siguiente" });
          if (!next || (next as HTMLButtonElement).disabled) break;
          fireEvent.click(next);
        }
        expect(screen.queryAllByRole("textbox")).toHaveLength(0);
        cleanup();
      }
    }
  });

  it("el botón comprobar muestra la corrección de la construcción actual", () => {
    for (const [id, Lesson] of [
      ["n2e-41", E41],
      ["n2e-42", E42],
      ["n2e-43", E43],
      ["n2e-44", E44],
    ] as const) {
      openAt(id, 3);
      render(<Lesson />);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });
});
