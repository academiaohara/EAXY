import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import B03 from "@/components/lesson/notebook/eso4b/B03Division";
import B04 from "@/components/lesson/notebook/eso4b/B04Ruffini";
import B05 from "@/components/lesson/notebook/eso4b/B05Raices";
import B06 from "@/components/lesson/notebook/eso4b/B06Identidades";
import B07 from "@/components/lesson/notebook/eso4b/B07Factorizacion";
import B08 from "@/components/lesson/notebook/eso4b/B08FraccionesSimplificar";
import B09 from "@/components/lesson/notebook/eso4b/B09FraccionesSuma";
import B10 from "@/components/lesson/notebook/eso4b/B10FraccionesProducto";
import B11 from "@/components/lesson/notebook/eso4b/B11Problemas";
import {
  checkAgujero,
  checkCociente,
  checkComunDenominador,
  checkCuadrado,
  checkDivision,
  checkFactores,
  checkJardin,
  checkRaices,
  checkRuffiniSigno,
  evalPoly,
  polyText,
  ruffini,
} from "@/components/lesson/notebook/eso4b/polinomios";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["n4b-03", B03],
  ["n4b-04", B04],
  ["n4b-05", B05],
  ["n4b-06", B06],
  ["n4b-07", B07],
  ["n4b-08", B08],
  ["n4b-09", B09],
  ["n4b-10", B10],
  ["n4b-11", B11],
] as const;

describe("4.º ESO B · 02 Polinomios y fracciones algebraicas", () => {
  it("las nueve lecciones propias abren su libreta", () => {
    const names = [
      "division-polinomios",
      "regla-ruffini",
      "raices-polinomio",
      "identidades-notables",
      "factorizacion-polinomios",
      "fracciones-algebraicas-simplificar",
      "fracciones-algebraicas-suma-resta",
      "fracciones-algebraicas-producto-cociente",
      "expresiones-algebraicas-problemas",
    ];
    names.forEach((n, i) => expect(notebookTopicForLesson(`${n}-4esob`)).toBe(`n4b-${String(3 + i).padStart(2, "0")}`));
  });

  it("Ruffini, valor numérico y escritura de polinomios", () => {
    expect(ruffini([2, 0, 3, 1], 1)).toEqual({ mid: [0, 2, 2, 5], bottom: [2, 2, 5, 6], quotient: [2, 2, 5], rest: 6 });
    expect(ruffini([1, -2, -5, 6], 1).rest).toBe(0);
    expect(evalPoly([1, -2, -5, 6], 3)).toBe(0);
    expect(polyText([1, -5, 7])).toBe("x² − 5x + 7");
    expect(polyText([2, 0, -1, 0])).toBe("2x³ − x");
  });

  it("validadores puros de los nueve retos", () => {
    expect(checkDivision(-3, 1).ok).toBe(true);
    expect(checkDivision(0, 4).message).toMatch(/D\(2\)/);
    expect(checkDivision(-1, 1).message).toMatch(/−5x/);
    expect(checkRuffiniSigno(-2).ok).toBe(true);
    expect(checkRuffiniSigno(2).message).toMatch(/x − 2/);
    expect(checkRaices([-2, 1, 3]).ok).toBe(true);
    expect(checkRaices([1, 2]).message).toMatch(/no es raíz/);
    expect(checkCuadrado(3).ok).toBe(true);
    expect(checkCuadrado(2).message).toMatch(/4 tiras/);
    expect(checkFactores([3, 1, 2]).ok).toBe(true);
    expect(checkFactores([1, 1, 2]).message).toMatch(/repetido/);
    expect(checkAgujero(2).ok).toBe(true);
    expect(checkAgujero(0).message).toMatch(/x = 0/);
    expect(checkComunDenominador("x + 1", "x − 1").ok).toBe(true);
    expect(checkComunDenominador("x", "x − 1").ok).toBe(false);
    expect(checkCociente(true, ["x", "x − 1"]).ok).toBe(true);
    expect(checkCociente(false, []).message).toMatch(/inversa/);
    expect(checkJardin(17.5).ok).toBe(true);
    expect(checkJardin(10).message).toMatch(/250/);
  });

  it("las hojas de teoría se dibujan en todos sus pasos", () => {
    for (const [id, Lesson] of LESSONS) {
      for (const page of [0, 1, 2]) {
        openAt(id, page);
        render(<Lesson />);
        expect(screen.getByLabelText(/4\.º de ESO B/)).toBeInTheDocument();
        fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        cleanup();
      }
    }
  });

  it("los retos no tienen campos de texto y no se aprueban sin tocar el dibujo", () => {
    for (const [id, Lesson] of LESSONS) {
      openAt(id, 3);
      render(<Lesson />);
      expect(screen.queryAllByRole("textbox")).toHaveLength(0);
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status"), id).toHaveAttribute("data-correct", "false");
      cleanup();
    }
  });

  it("cada reto se resuelve manipulando el dibujo", () => {
    const check = (id: string) => {
      fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
      expect(screen.getByRole("status"), id).toHaveAttribute("data-correct", "true");
      cleanup();
    };
    const press = (name: string, key: string, n: number) => {
      const h = screen.getByRole("button", { name });
      for (let i = 0; i < n; i++) fireEvent.keyDown(h, { key });
    };
    const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

    openAt("n4b-03", 3);
    render(<B03 />);
    press("Punto Q de la recta cociente", "ArrowDown", 3);
    press("Punto R del resto", "ArrowDown", 3);
    check("n4b-03");

    openAt("n4b-04", 3);
    render(<B04 />);
    press("Valor de a", "ArrowLeft", 2);
    check("n4b-04");

    openAt("n4b-05", 3);
    render(<B05 />);
    for (const c of ["−2", "1", "3"]) tap(`Candidato ${c}`);
    check("n4b-05");

    openAt("n4b-06", 3);
    render(<B06 />);
    press("Esquina del cuadrado", "ArrowRight", 2);
    check("n4b-06");

    openAt("n4b-07", 3);
    render(<B07 />);
    press("Raíz r1", "ArrowRight", 2);
    press("Raíz r2", "ArrowRight", 2);
    press("Raíz r3", "ArrowLeft", 1);
    check("n4b-07");

    openAt("n4b-08", 3);
    render(<B08 />);
    press("Punto vacío sobre la curva", "ArrowLeft", 2);
    check("n4b-08");

    openAt("n4b-09", 3);
    render(<B09 />);
    tap("Multiplicar la primera fracción por x + 1");
    tap("Multiplicar la segunda fracción por x − 1");
    check("n4b-09");

    openAt("n4b-10", 3);
    render(<B10 />);
    tap("Dar la vuelta a la segunda fracción");
    tap("Factor x − 1 del numerador");
    tap("Factor x del denominador");
    check("n4b-10");

    openAt("n4b-11", 3);
    render(<B11 />);
    press("Esquina del jardín", "ArrowRight", 19);
    check("n4b-11");
  });
});
