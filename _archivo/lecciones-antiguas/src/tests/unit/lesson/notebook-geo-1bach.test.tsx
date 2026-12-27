import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkCombinacion, checkCorte, checkDosPuntos, checkOrtogonal, checkParalelogramo, checkPie, checkProductoEscalar, dot } from "@/components/lesson/notebook/bach1/geo1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["vectores-plano", "V54Vectores"],
  ["operaciones-vectores", "V55Operaciones"],
  ["producto-escalar", "V56Escalar"],
  ["bases-ortonormales", "V57Bases"],
  ["ecuaciones-recta", "V58Recta"],
  ["posiciones-relativas", "V59Posiciones"],
  ["distancia-punto-recta", "V60Distancia"],
] as const;
const key = (i: number) => `n1b-${54 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 05 Geometría (1 a 7)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(dot([2, 1], [4, 2])).toBe(10);
    expect(checkParalelogramo([-2, 2]).ok).toBe(true);
    expect(checkParalelogramo([0, 0]).message).toMatch(/DC/);
    expect(checkCombinacion(1, 1).ok).toBe(true);
    expect(checkCombinacion(2, 0).ok).toBe(false);
    expect(checkProductoEscalar([4, 2]).ok).toBe(true);
    expect(checkProductoEscalar([5, 0]).ok).toBe(true);
    expect(checkProductoEscalar([1, 1]).message).toMatch(/no 10/);
    expect(checkOrtogonal([-1, 2]).ok).toBe(true);
    expect(checkOrtogonal([2, -4]).message).toMatch(/√5/);
    expect(checkDosPuntos([1, 1], [3, 4]).ok).toBe(true);
    expect(checkDosPuntos([1, 1], [1, 1]).message).toMatch(/coinciden/);
    expect(checkDosPuntos([0, 0], [1, 1]).message).toMatch(/no está/);
    expect(checkCorte([1, 3]).ok).toBe(true);
    expect(checkCorte([2, 2]).message).toMatch(/x \+ y = 4/);
    expect(checkPie(1).ok).toBe(true);
    expect(checkPie(0).ok).toBe(false);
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
    const solve: Record<string, () => void> = {
      V54Vectores: () => {
        press("Vértice D", "ArrowLeft", 2);
        press("Vértice D", "ArrowUp", 2);
      },
      V55Operaciones: () => {
        press("Múltiplo de u", "ArrowDown", 1);
        press("Múltiplo de v", "ArrowUp", 2);
      },
      V56Escalar: () => {
        press("Extremo de v", "ArrowRight", 3);
        press("Extremo de v", "ArrowUp", 1);
      },
      V57Bases: () => press("Extremo de v", "ArrowDown", 3),
      V58Recta: () => {
        press("Punto P", "ArrowRight", 1);
        press("Punto P", "ArrowUp", 1);
        press("Punto Q", "ArrowRight", 1);
        press("Punto Q", "ArrowUp", 4);
      },
      V59Posiciones: () => {
        press("Punto P", "ArrowRight", 1);
        press("Punto P", "ArrowUp", 3);
      },
      V60Distancia: () => press("Punto H de la recta", "ArrowUp", 3),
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
