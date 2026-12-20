import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import A89 from "@/components/lesson/notebook/eso4a/A89AnaliticaVectores";
import A90 from "@/components/lesson/notebook/eso4a/A90AnaliticaModulo";
import A91 from "@/components/lesson/notebook/eso4a/A91AnaliticaOperaciones";
import A92 from "@/components/lesson/notebook/eso4a/A92AnaliticaPuntoMedio";
import A93 from "@/components/lesson/notebook/eso4a/A93AnaliticaDistancia";
import A94 from "@/components/lesson/notebook/eso4a/A94AnaliticaRectaVector";
import A95 from "@/components/lesson/notebook/eso4a/A95AnaliticaParalelas";
import A96 from "@/components/lesson/notebook/eso4a/A96AnaliticaPerpendiculares";
import {
  checkCombinacion,
  checkDireccion,
  checkDistanciaEje,
  checkModulo5,
  checkParalela,
  checkPerpendicular,
  checkSimetrico,
  checkVectorIgual,
} from "@/components/lesson/notebook/eso4a/analitica";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["n4a-89", A89],
  ["n4a-90", A90],
  ["n4a-91", A91],
  ["n4a-92", A92],
  ["n4a-93", A93],
  ["n4a-94", A94],
  ["n4a-95", A95],
  ["n4a-96", A96],
] as const;

describe("4.º ESO A · 12 Geometría analítica", () => {
  it("las ocho lecciones y sus gemelas de 4.º B abren su libreta", () => {
    const names = ["vectores", "modulo", "operaciones", "punto-medio", "distancia", "recta-vector", "paralelas", "perpendiculares"];
    names.forEach((n, i) => {
      expect(notebookTopicForLesson(`analitica-${n}-4eso`)).toBe(`n4a-${89 + i}`);
      expect(notebookTopicForLesson(`analitica-${n}-4esob`)).toBe(`n4a-${89 + i}`);
    });
  });

  it("validadores puros de los ocho retos", () => {
    expect(checkVectorIgual([7, 4]).ok).toBe(true);
    expect(checkVectorIgual([8, 2]).message).toMatch(/AB = B − A = \(4, 2\)/);

    expect(checkModulo5([5, 4]).ok).toBe(true);
    expect(checkModulo5([-2, 5]).ok).toBe(true);
    expect(checkModulo5([6, 1]).message).toMatch(/horizontal/);
    expect(checkModulo5([3, 3]).message).toMatch(/√8/);

    expect(checkCombinacion([3, 4]).ok).toBe(true);
    expect(checkCombinacion([2, 1]).ok).toBe(false);

    expect(checkSimetrico([4, 5]).ok).toBe(true);
    expect(checkSimetrico([6, 2]).message).toMatch(/\(2, 1,5\)/);

    expect(checkDistanciaEje(5).ok).toBe(true);
    expect(checkDistanciaEje(-1).ok).toBe(true);
    expect(checkDistanciaEje(8).message).toMatch(/√52/);

    expect(checkDireccion([1, 3]).ok).toBe(true);
    expect(checkDireccion([4, 5]).ok).toBe(true);
    expect(checkDireccion([-2, 1]).message).toMatch(/coincide con A/);
    expect(checkDireccion([4, 2]).ok).toBe(false);

    expect(checkParalela([6, 1]).ok).toBe(true);
    expect(checkParalela([2, -1]).ok).toBe(true);
    expect(checkParalela([7, 3]).message).toMatch(/1\/2/);

    expect(checkPerpendicular([3, 4]).ok).toBe(true);
    expect(checkPerpendicular([7, 3]).message).toMatch(/no 0/);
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
    const solve = (id: string, Lesson: (typeof LESSONS)[number][1], handle: string, keys: [string, number][]) => {
      openAt(id, 3);
      render(<Lesson />);
      const h = screen.getByRole("button", { name: handle });
      for (const [key, n] of keys) for (let i = 0; i < n; i++) fireEvent.keyDown(h, { key });
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status"), id).toHaveAttribute("data-correct", "true");
      cleanup();
    };
    solve("n4a-89", A89, "Extremo D", [["ArrowLeft", 1], ["ArrowUp", 2]]);
    solve("n4a-90", A90, "Extremo B", [["ArrowLeft", 2], ["ArrowUp", 3]]);
    solve("n4a-91", A91, "Extremo W", [["ArrowRight", 1], ["ArrowUp", 3]]);
    solve("n4a-92", A92, "Extremo B", [["ArrowLeft", 2], ["ArrowUp", 3]]);
    solve("n4a-93", A93, "Punto P del eje X", [["ArrowLeft", 3]]);
    solve("n4a-94", A94, "Punto B de la recta", [["ArrowLeft", 3], ["ArrowUp", 1]]);
    solve("n4a-95", A95, "Punto Q", [["ArrowLeft", 1], ["ArrowDown", 2]]);
    solve("n4a-96", A96, "Punto Q", [["ArrowLeft", 4], ["ArrowUp", 1]]);
  });
});
