import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkNivel, checkOptimo, checkRestriccion, checkSemiplano, checkSistemaIneq, checkVertices, clip, region } from "@/components/lesson/notebook/bach2/pl2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["inecuaciones-dos-incognitas", "Pl148Semiplano", false],
  ["sistemas-inecuaciones", "Pl149Sistemas", false],
  ["region-factible-vertices", "Pl150Vertices", false],
  ["planteamiento-pl", "Pl151Modelo", false],
  ["teorema-fundamental-pl", "Pl152Teorema", false],
  ["rectas-nivel", "Pl153Nivel", false],
] as const;
const key = (i: number) => `n2b-${148 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("CCSS II; 03 Programación lineal (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(region([[1, 1, 6], [2, 1, 8], [-1, 0, 0], [0, -1, 0]])).toHaveLength(4);
    expect(clip([[0, 0], [2, 0], [2, 2], [0, 2]], [1, 0, 1])).toHaveLength(4);
    expect(checkSemiplano([0, 8], [4, 0], true).ok).toBe(true);
    expect(checkSemiplano([0, 8], [4, 0], false).message).toMatch(/lado/);
    expect(checkSemiplano([0, 4], [4, 0], true).ok).toBe(false);
    expect(checkSistemaIneq(true, true, [3, 2]).ok).toBe(true);
    expect(checkSistemaIneq(true, false, [3, 2]).message).toMatch(/no la cumple/);
    expect(checkVertices([[2, 4], [0, 0], [0, 6], [4, 0]]).ok).toBe(true);
    expect(checkVertices([[0, 8], [0, 0], [0, 6], [4, 0]]).message).toMatch(/no es un vértice/);
    expect(checkRestriccion(2, 1, 8).ok).toBe(true);
    expect(checkRestriccion(1, 2, 8).message).toMatch(/cambiados/);
    expect(checkOptimo([2, 4]).ok).toBe(true);
    expect(checkOptimo([5, 5]).message).toMatch(/no cumple/);
    expect(checkNivel(140).ok).toBe(true);
    expect(checkNivel(160).message).toMatch(/imposible/);
  });

  it("todas las hojas se dibujan y los retos empiezan sin resolver ni casillas", async () => {
    for (const [i, [, file]] of LESSONS.entries()) {
      const Lesson = await load(file);
      for (const page of [0, 1, 2, 3]) {
        openAt(key(i), page);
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
    const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    const solve: Record<string, () => void> = {
      Pl148Semiplano: () => {
        press("Primer punto de la recta", "ArrowUp", 4);
        press("Segundo punto de la recta", "ArrowLeft", 2);
        press("Segundo punto de la recta", "ArrowDown", 1);
        tap("Cambiar el lado sombreado");
      },
      Pl149Sistemas: () => {
        tap("Lado de x + y ≤ 5");
        press("Esquina de la región", "ArrowRight", 2);
        press("Esquina de la región", "ArrowDown", 4);
      },
      Pl150Vertices: () => {
        press("Vértice 1", "ArrowLeft", 1);
        press("Vértice 1", "ArrowDown", 1);
        press("Vértice 2", "ArrowRight", 1);
        press("Vértice 2", "ArrowDown", 2);
        press("Vértice 3", "ArrowLeft", 3);
        press("Vértice 3", "ArrowDown", 1);
        press("Vértice 4", "ArrowLeft", 1);
        press("Vértice 4", "ArrowUp", 2);
      },
      Pl151Modelo: () => {
        press("Coeficiente a", "ArrowRight", 1);
        press("Horas c", "ArrowRight", 2);
      },
      Pl152Teorema: () => {
        press("Plan de producción", "ArrowRight", 1);
        press("Plan de producción", "ArrowUp", 3);
      },
      Pl153Nivel: () => press("Valor de Z", "ArrowRight", 10),
    };
    for (const [i, [, file]] of LESSONS.entries()) {
      openAt(key(i), 3);
      const Lesson = await load(file);
      render(<Lesson />);
      solve[file]();
      comprobar();
      expect(correct(), file).toBe("true");
      cleanup();
    }
  }, 60_000);
});
