import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { CLASS_COUNTS, checkAbsolutas, checkCaja, checkCentrales, checkHistograma, checkMuestra, checkSectores } from "@/components/lesson/notebook/bach1/est1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["conceptos-estadistica", "E103Conceptos"],
  ["tablas-frecuencias", "E104Frecuencias"],
  ["datos-agrupados", "E105Agrupados"],
  ["graficos-estadisticos", "E106Graficos"],
  ["media-mediana-moda", "E107Centrales"],
  ["percentiles-cuartiles", "E108Cuartiles"],
] as const;
const key = (i: number) => `n1b-${103 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 10 Estadística (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkMuestra([0, 1, 2, 3, 4, 5, 30, 31, 32, 33]).ok).toBe(true);
    expect(checkMuestra([0, 1, 2]).message).toMatch(/n = 10/);
    expect(checkMuestra([0, 1, 2, 3, 4, 30, 31, 32, 33, 34]).message).toMatch(/5 azules/);
    expect(checkAbsolutas([3, 7, 12, 5, 3]).ok).toBe(true);
    expect(checkAbsolutas([3, 8, 12, 5, 3]).message).toMatch(/11/);
    expect(CLASS_COUNTS).toEqual([3, 8, 6, 3]);
    expect(checkHistograma([3, 8, 6, 3]).ok).toBe(true);
    expect(checkHistograma([3, 7, 6, 3]).message).toMatch(/\[40, 50\[/);
    expect(checkSectores(25, 40).ok).toBe(true);
    expect(checkSectores(25, 35).message).toMatch(/15/);
    expect(checkCentrales(4, 3, 2).ok).toBe(true);
    expect(checkCentrales(3, 3, 2).message).toMatch(/28\/7/);
    expect(checkCentrales(4, 4, 2).message).toMatch(/4\.º/);
    expect(checkCaja(4, 5, 6).ok).toBe(true);
    expect(checkCaja(4, 4, 6).message).toMatch(/10\.º/);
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
      E103Conceptos: () => {
        [1, 2, 3, 4, 5, 6].forEach((n) => tap(`Persona ${n}, azul`));
        [25, 26, 27, 28].forEach((n) => tap(`Persona ${n}, roja`));
      },
      E104Frecuencias: () => [2, 6, 11, 4, 2].forEach((t, i) => press(`Barra de x = ${i}`, "ArrowUp", t)),
      E105Agrupados: () => [3, 8, 6, 3].forEach((t, i) => press(`Barra de [${30 + 10 * i}, ${40 + 10 * i}[`, "ArrowUp", t)),
      E106Graficos: () => {
        press("Corte en contra | abstención", "ArrowRight", 20);
        press("Corte a favor | en contra", "ArrowRight", 15);
      },
      E107Centrales: () => {
        press("Media", "ArrowLeft", 4);
        press("Mediana", "ArrowLeft", 5);
        press("Moda", "ArrowLeft", 6);
      },
      E108Cuartiles: () => {
        press("Q1", "ArrowRight", 2);
        press("Mediana", "ArrowLeft", 3);
        press("Q3", "ArrowLeft", 4);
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
