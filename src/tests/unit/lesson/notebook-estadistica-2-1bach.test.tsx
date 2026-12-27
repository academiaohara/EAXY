import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { MARG_X, checkCorrelacion, checkDispersion, checkIndependiente, checkIntervalo95, checkMarginal, checkRegresion } from "@/components/lesson/notebook/bach1/est1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["dispersion", "E109Dispersion"],
  ["variacion-relativa", "E110Variacion"],
  ["doble-entrada", "E111DobleEntrada"],
  ["independencia-nube", "E112Independencia"],
  ["correlacion", "E113Correlacion"],
  ["regresion-prediccion", "E114Regresion"],
] as const;
const key = (i: number) => `n1b-${109 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 10 Estadística (7 a 12)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkDispersion([3, 3, 7, 7]).ok).toBe(true);
    expect(checkDispersion([1, 5, 5, 9]).ok).toBe(false);
    expect(checkDispersion([4, 5, 5, 7]).message).toMatch(/sumar 20/);
    expect(checkIntervalo95(70, 130).ok).toBe(true);
    expect(checkIntervalo95(85, 115).message).toMatch(/68/);
    expect(MARG_X).toEqual([6, 12, 7]);
    expect(checkMarginal([6, 12, 7]).ok).toBe(true);
    expect(checkMarginal([6, 13, 7]).message).toMatch(/x = 3/);
    expect(checkIndependiente(12).ok).toBe(true);
    expect(checkIndependiente(20).ok).toBe(false);
    expect(checkCorrelacion([6, 5, 4, 3, 2, 1]).ok).toBe(true);
    expect(checkCorrelacion([1, 2, 3, 4, 5, 6]).message).toMatch(/directa/);
    expect(checkRegresion(1, 7).ok).toBe(true);
    expect(checkRegresion(2, 8).message).toMatch(/punto medio/);
    expect(checkRegresion(1, 6).message).toMatch(/pendiente/);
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
      E109Dispersion: () => {
        press("Nota 1", "ArrowLeft", 1);
        press("Nota 2", "ArrowLeft", 2);
        press("Nota 3", "ArrowRight", 2);
        press("Nota 4", "ArrowRight", 1);
      },
      E110Variacion: () => {
        press("Extremo izquierdo", "ArrowLeft", 4);
        press("Extremo derecho", "ArrowRight", 4);
      },
      E111DobleEntrada: () => [4, 10, 5].forEach((t, i) => press(`Barra de x = ${i + 2}`, "ArrowUp", t)),
      E112Independencia: () => press("Casilla A y C", "ArrowLeft", 13),
      E113Correlacion: () =>
        [
          ["ArrowUp", 4],
          ["ArrowUp", 1],
          ["ArrowUp", 1],
          ["ArrowDown", 2],
          ["ArrowDown", 2],
          ["ArrowDown", 5],
        ].forEach(([k, t], i) => press(`Punto ${i + 1}`, k as string, t as number)),
      E114Regresion: () => {
        press("Recta en x = 0", "ArrowDown", 4);
        press("Recta en x = 6", "ArrowUp", 2);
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
