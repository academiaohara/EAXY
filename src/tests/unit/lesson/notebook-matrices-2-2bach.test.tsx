import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAdyacencia, checkDespeje, checkGaussJordan, checkInversa, checkRango, checkTraspuesta } from "@/components/lesson/notebook/bach2/mat2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["traspuesta-simetricas", "M07Traspuesta", "n2b-07"],
  ["matriz-inversa", "M08Inversa", "n2b-08"],
  ["inversa-gauss-jordan", "M09GaussJordan", "n2b-09"],
  ["ecuaciones-matriciales", "M10Ecuaciones", "n2b-10"],
  ["rango-matriz", "M11Rango", "n2b-11"],
  ["grafos-matrices", "M12Grafos", "n2b-12"],
] as const;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 01 Matrices (7 a 12)", () => {
  it("cada lección y su gemela de CCSS II abren su libreta", () => {
    LESSONS.forEach(([slug, , k]) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(k);
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(k);
    });
  });

  it("correcciones", () => {
    expect(checkTraspuesta({ "11": 0, "12": 3, "21": 1, "22": 4, "31": 2, "32": 5 }).ok).toBe(true);
    expect(checkTraspuesta({ "11": 0, "12": 1 }).ok).toBe(false);
    expect(checkInversa([1, -1, -1, 2]).ok).toBe(true);
    expect(checkInversa([1, 0, 0, 1]).ok).toBe(false);
    expect(checkGaussJordan(["a21-1", "a12-2"]).ok).toBe(true);
    expect(checkGaussJordan([]).ok).toBe(false);
    expect(checkDespeje("derecha").ok).toBe(true);
    expect(checkDespeje("izquierda").message).toMatch(/A⁻¹·X·A/);
    expect(checkRango(["a21-2", "a31-3", "a32-1"]).ok).toBe(true);
    expect(checkRango(["a21-2"]).ok).toBe(false);
    expect(checkAdyacencia(["12", "23", "31", "34", "42"]).ok).toBe(true);
    expect(checkAdyacencia(["21"]).message).toMatch(/salida/);
  });

  it("todas las hojas se dibujan y los retos empiezan sin resolver ni casillas", async () => {
    for (const [, file, k] of LESSONS) {
      const Lesson = await load(file);
      for (const page of [0, 1, 2, 3]) {
        openAt(k, page);
        render(<Lesson />);
        if (page < 3) fireEvent.click(screen.getAllByRole("button", { name: /^Ir al paso/ }).at(-1)!);
        else {
          expect(screen.queryByRole("textbox")).toBeNull();
          expect(screen.queryByRole("spinbutton")).toBeNull();
          comprobar();
          expect(correct()).toBe("false");
        }
        cleanup();
      }
    }
  }, 60_000);

  it("los retos se resuelven manipulando el dibujo", async () => {
    const solve: Record<string, () => void> = {
      M07Traspuesta: () => {
        for (let i = 1; i <= 3; i++)
          for (let j = 1; j <= 2; j++) {
            tap(`Elemento de A en fila ${j}, columna ${i}`);
            tap(`Casilla de la traspuesta en fila ${i}, columna ${j}`);
          }
      },
      M08Inversa: () => ["Bajar B fila 1, columna 2", "Bajar B fila 2, columna 1", "Subir B fila 2, columna 2"].forEach(tap),
      M09GaussJordan: () => ["Aplicar F₂ → F₂ − F₁", "Aplicar F₁ → F₁ − 2F₂"].forEach(tap),
      M10Ecuaciones: () => tap("Multiplicar por A⁻¹ por la derecha"),
      M11Rango: () => ["Aplicar F₂ → F₂ − 2F₁", "Aplicar F₃ → F₃ − 3F₁", "Aplicar F₃ → F₃ − F₂"].forEach(tap),
      M12Grafos: () => ["De 1 a 2", "De 2 a 3", "De 3 a 1", "De 3 a 4", "De 4 a 2"].forEach(tap),
    };
    for (const [, file, k] of LESSONS) {
      openAt(k, 3);
      const Lesson = await load(file);
      render(<Lesson />);
      solve[file]();
      comprobar();
      expect(correct(), file).toBe("true");
      cleanup();
    }
  }, 60_000);
});
