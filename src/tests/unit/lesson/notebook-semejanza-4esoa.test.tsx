import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A81 from "@/components/lesson/notebook/eso4a/A81SemejanzaFiguras";
import A82 from "@/components/lesson/notebook/eso4a/A82SemejanzaEscala";
import A83 from "@/components/lesson/notebook/eso4a/A83SemejanzaRazones";
import A84 from "@/components/lesson/notebook/eso4a/A84SemejanzaTales";
import A85 from "@/components/lesson/notebook/eso4a/A85SemejanzaTriangulos";
import A86 from "@/components/lesson/notebook/eso4a/A86SemejanzaRectangulos";
import A87 from "@/components/lesson/notebook/eso4a/A87SemejanzaTroncos";
import A88 from "@/components/lesson/notebook/eso4a/A88SemejanzaHomotecia";
import {
  checkAmpliacionArea,
  checkCentroHomotecia,
  checkEscalaMapa,
  checkRectanguloSemejante,
  checkTalesDE,
  checkTrianguloSemejante,
  checkVaraSombra,
  checkVerticeTronco,
} from "@/components/lesson/notebook/eso4a/semejanza";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["n4a-81", A81],
  ["n4a-82", A82],
  ["n4a-83", A83],
  ["n4a-84", A84],
  ["n4a-85", A85],
  ["n4a-86", A86],
  ["n4a-87", A87],
  ["n4a-88", A88],
] as const;

describe("4.º ESO A · 11 La semejanza", () => {
  it("las ocho lecciones y sus gemelas de 4.º B abren su libreta", () => {
    const names = ["figuras", "escala", "razones", "tales", "triangulos", "rectangulos", "troncos", "homotecia"];
    names.forEach((n, i) => {
      expect(notebookTopicForLesson(`semejanza-${n}-4eso`)).toBe(`n4a-${81 + i}`);
      expect(notebookTopicForLesson(`semejanza-${n}-4esob`)).toBe(`n4a-${81 + i}`);
    });
  });

  it("validadores puros de los ocho retos", () => {
    expect(checkRectanguloSemejante(4, 6).ok).toBe(true);
    expect(checkRectanguloSemejante(5, 4).message).toMatch(/diagonal/);
    expect(checkRectanguloSemejante(6, 9).message).toMatch(/perímetro es 30/);

    expect(checkEscalaMapa(12).ok).toBe(true);
    expect(checkEscalaMapa(10).message).toMatch(/150 km/);

    expect(checkAmpliacionArea(3).ok).toBe(true);
    expect(checkAmpliacionArea(2).message).toMatch(/12 u²/);

    expect(checkTalesDE(8).ok).toBe(true);
    expect(checkTalesDE(6).message).toMatch(/DE = 18 · 6\/12 = 9/);

    expect(checkTrianguloSemejante(5, 6).ok).toBe(true);
    expect(checkTrianguloSemejante(13, 6).ok).toBe(true);
    expect(checkTrianguloSemejante(9, 4).ok).toBe(false);

    expect(checkVaraSombra(10).ok).toBe(true);
    expect(checkVaraSombra(6).message).toMatch(/acércala/);
    expect(checkVaraSombra(11.5).message).toMatch(/Aléjala/);

    expect(checkVerticeTronco(21).ok).toBe(true);
    expect(checkVerticeTronco(15).message).toMatch(/generatriz/);

    expect(checkCentroHomotecia(2, 1).ok).toBe(true);
    expect(checkCentroHomotecia(14, 10).message).toMatch(/rayo/);
  });

  it("las hojas de teoría se dibujan en todos sus pasos", () => {
    for (const [id, Lesson] of LESSONS) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByLabelText(/4\.º de ESO A/)).toBeInTheDocument();
        fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        cleanup();
      }
    }
  });

  it("los retos no tienen campos de texto y no se aprueban sin mover el dibujo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status")).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("cada reto se resuelve moviendo su punto con el teclado", () => {
    const solve = (
      id: string,
      Lesson: (typeof LESSONS)[number][1],
      handle: string,
      keys: [string, number][],
    ) => {
      openAt(id, 3);
      render(<Lesson />);
      const h = screen.getByRole("button", { name: handle });
      for (const [key, n] of keys) for (let i = 0; i < n; i++) fireEvent.keyDown(h, { key });
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status"), id).toHaveAttribute("data-correct", "true");
      cleanup();
    };
    solve("n4a-81", A81, "Esquina P del rectángulo", [["ArrowLeft", 2], ["ArrowUp", 4]]);
    solve("n4a-82", A82, "Ciudad B", [["ArrowRight", 14]]);
    solve("n4a-83", A83, "Asa de la ampliación", [["ArrowRight", 3]]);
    solve("n4a-84", A84, "Punto D sobre AB", [["ArrowRight", 4]]);
    solve("n4a-85", A85, "Vértice C′", [["ArrowLeft", 4], ["ArrowUp", 2]]);
    solve("n4a-86", A86, "Pie de la vara", [["ArrowRight", 8]]);
    solve("n4a-87", A87, "Vértice V del cono", [["ArrowUp", 6]]);
    solve("n4a-88", A88, "Centro O", [["ArrowLeft", 12], ["ArrowDown", 9]]);
  });
});
