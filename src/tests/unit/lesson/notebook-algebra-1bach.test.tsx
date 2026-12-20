import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import {
  checkArea,
  checkDivisionPrueba,
  checkFactorizacion,
  checkK,
  checkRaicesBach,
  checkSimplificar,
  polyMul,
} from "@/components/lesson/notebook/bach1/algebra";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["polinomios-operaciones", "G16Polinomios"],
  ["polinomios-division", "G17Division"],
  ["ruffini-resto", "G18Ruffini"],
  ["raices-polinomio", "G19Raices"],
  ["factorizacion", "G20Factorizacion"],
  ["fracciones-algebraicas", "G21Fracciones"],
] as const;
const key = (i: number) => `n1b-${16 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 02 Álgebra: polinomios y fracciones", () => {
  it("cada lección y su gemela de CCSS I abren la misma libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(polyMul([1, 2], [1, 3])).toEqual([1, 5, 6]);
    expect(checkArea(2, 3).ok).toBe(true);
    expect(checkArea(3, 2).ok).toBe(true);
    expect(checkArea(1, 4).message).toMatch(/unidades/);
    expect(checkDivisionPrueba(2, 4, -2).ok).toBe(true);
    expect(checkDivisionPrueba(2, 4, 0).message).toMatch(/resto es −2/);
    expect(checkDivisionPrueba(0, 0, -2).ok).toBe(false);
    expect(checkK(1).ok).toBe(true);
    expect(checkK(0).message).toMatch(/−2/);
    expect(checkRaicesBach([-3, -1, 2]).ok).toBe(true);
    expect(checkRaicesBach([1]).message).toMatch(/no es raíz/);
    expect(checkRaicesBach([2]).ok).toBe(false);
    expect(checkFactorizacion([1, 2, 1]).ok).toBe(true);
    expect(checkFactorizacion([1, 2]).message).toMatch(/3 factores/);
    expect(checkFactorizacion([1, 2, 2]).ok).toBe(false);
    expect(checkSimplificar([[1, 1]]).ok).toBe(true);
    expect(checkSimplificar([[0, 0]]).message).toMatch(/no son el mismo/);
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
      G16Polinomios: () => {
        press("Borde derecho", "ArrowRight", 1);
        press("Borde inferior", "ArrowDown", 2);
      },
      G17Division: () => {
        press("Cociente en x = 0", "ArrowUp", 2);
        press("Cociente en x = 2", "ArrowUp", 4);
        press("Resto", "ArrowDown", 2);
      },
      G18Ruffini: () => press("Valor de k", "ArrowRight", 4),
      G19Raices: () => ["−3", "−1", "2"].forEach((c) => tap(`Candidato ${c}`)),
      G20Factorizacion: () => {
        tap("Añadir factor con raíz 1");
        tap("Añadir factor con raíz 1");
        tap("Añadir factor con raíz 2");
      },
      G21Fracciones: () => {
        tap("Numerador: x + 1");
        tap("Denominador: x + 1");
      },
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
