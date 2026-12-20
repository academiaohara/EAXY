import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkConmuta, checkEscalar, checkIndices, checkPotencia, checkTriangular } from "@/components/lesson/notebook/bach2/mat2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["concepto-matriz", "M01Concepto", "n2b-01"],
  ["tipos-matrices", "M02Tipos", "n2b-02"],
  ["suma-escalar", "M03Suma", "n2b-03"],
  ["propiedades-producto", "M05Propiedades", "n2b-05"],
  ["potencias-matrices", "M06Potencias", "n2b-06"],
] as const;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 01 Matrices (1, 2, 3, 5 y 6)", () => {
  it("cada lección y su gemela de CCSS II abren su libreta; el producto sigue en «matrices»", () => {
    LESSONS.forEach(([slug, , k]) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(k);
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(k);
    });
    expect(notebookTopicForLesson("producto-matrices-2bach")).toBe("n2b-163");
  });

  it("correcciones", () => {
    expect(checkIndices(["32", "13", "21"]).ok).toBe(true);
    expect(checkIndices(["31"]).message).toMatch(/Primero va la fila/);
    expect(checkTriangular(["21", "31", "32", "41", "42", "43"]).ok).toBe(true);
    expect(checkTriangular(["12"]).message).toMatch(/debajo/);
    expect(checkTriangular(["11"]).message).toMatch(/diagonal principal/);
    expect(checkEscalar(-2).ok).toBe(true);
    expect(checkEscalar(1).message).toMatch(/−1/);
    expect(checkConmuta(2, 2).ok).toBe(true);
    expect(checkConmuta(2, 1).ok).toBe(false);
    expect(checkPotencia(4).ok).toBe(true);
    expect(checkPotencia(2).message).toMatch(/180/);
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
      M01Concepto: () => ["Fila 1, columna 3", "Fila 2, columna 1", "Fila 3, columna 2"].forEach(tap),
      M02Tipos: () => ["21", "31", "32", "41", "42", "43"].forEach((c) => tap(`Fila ${c[0]}, columna ${c[1]}`)),
      M03Suma: () => press("Número k", "ArrowLeft", 3),
      M05Propiedades: () => press("Elemento a", "ArrowLeft", 1),
      M06Potencias: () => press("Exponente n", "ArrowRight", 3),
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
