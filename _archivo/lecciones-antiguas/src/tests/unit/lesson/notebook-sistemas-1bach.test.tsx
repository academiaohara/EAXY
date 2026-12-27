import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import {
  checkGauss,
  checkIndeterminado,
  checkPrecios,
  checkRegion,
  clasifica,
  clipPolygon,
  gaussRows,
} from "@/components/lesson/notebook/bach1/sistemas";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["sistemas-gauss", "G27Gauss"],
  ["discusion-sistemas", "G28Discusion"],
  ["problemas-sistemas", "G29Problemas"],
  ["sistemas-inecuaciones", "G30SistemasInecuaciones"],
] as const;
const key = (i: number) => `n1b-${27 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const tap = (name: string, times = 1) => {
  for (let i = 0; i < times; i++) fireEvent.click(screen.getByRole("button", { name }));
};
const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 02 Álgebra: sistemas", () => {
  it("cada lección y su gemela de CCSS I abren la misma libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(gaussRows(-2, -1, -1)).toEqual([
      [1, 1, 1, 6],
      [0, 1, -1, -1],
      [0, 0, 3, 9],
    ]);
    expect(checkGauss(-2, -1, -1).ok).toBe(true);
    expect(checkGauss(-1, -1, -1).message).toMatch(/fila 2/);
    expect(checkGauss(-2, -1, 0).message).toMatch(/fila 3/);
    expect(clasifica(3, 0)).toBe("SCD");
    expect(clasifica(2, 3)).toBe("SI");
    expect(checkIndeterminado(2, 1).ok).toBe(true);
    expect(checkIndeterminado(2, 0).message).toMatch(/incompatible/);
    expect(checkPrecios([4, 2, 8]).ok).toBe(true);
    expect(checkPrecios([2, 2, 2]).message).toMatch(/ticket 1/);
    expect(checkRegion([true, false, false]).ok).toBe(true);
    expect(checkRegion([true, true, false]).message).toMatch(/x − y ≥ 1/);
    const tri = clipPolygon(
      clipPolygon(
        clipPolygon(
          [
            [-3, -2],
            [10, -2],
            [10, 7],
            [-3, 7],
          ],
          1,
          1,
          4,
          true,
        ),
        1,
        -1,
        1,
        false,
      ),
      0,
      1,
      0,
      false,
    );
    const xs = tri.map(([x]) => x);
    expect(Math.min(...xs)).toBeCloseTo(1);
    expect(Math.max(...xs)).toBeCloseTo(4);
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
      G27Gauss: () => {
        tap("Restar F1 a la fila 2", 2);
        tap("Restar F1 a la fila 3");
        tap("Restar F2 a la fila 3");
      },
      G28Discusion: () => {
        press("Valor de m", "ArrowRight", 2);
        press("Valor de n", "ArrowRight", 1);
      },
      G29Problemas: () => {
        press("Precio del cuaderno", "ArrowRight", 2);
        press("Precio de la carpeta", "ArrowRight", 6);
      },
      G30SistemasInecuaciones: () => {
        tap("Lado de x + y ≤ 4");
        tap("Lado de x − y ≥ 1");
        tap("Lado de y ≥ 0");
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
