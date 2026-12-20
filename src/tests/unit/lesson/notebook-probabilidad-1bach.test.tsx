import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkBastoFigura, checkCaraPar, checkDadoCargado, checkIndependientes, checkNiNi, checkUrna38 } from "@/components/lesson/notebook/bach1/prob1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["experimentos-sucesos", "P91Experimentos"],
  ["operaciones-sucesos", "P92Operaciones"],
  ["asignacion-probabilidades", "P93Asignacion"],
  ["axiomas-probabilidad", "P94Axiomas"],
  ["union-probabilidad", "P95Union"],
  ["condicionada-independencia", "P96Condicionada"],
] as const;
const key = (i: number) => `n1b-${91 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const tap = (name: string | RegExp, times = 1) => {
  for (let i = 0; i < times; i++) fireEvent.click(screen.getAllByRole("button", { name })[0]!);
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 09 Probabilidad (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkCaraPar(["C6", "C2", "C4"]).ok).toBe(true);
    expect(checkCaraPar(["C2", "X4"]).message).toMatch(/X4/);
    expect(checkCaraPar(["C2"]).message).toMatch(/faltan/);
    expect(checkNiNi([5, 1]).ok).toBe(true);
    expect(checkNiNi([1, 6]).message).toMatch(/6/);
    expect(checkUrna38(3, 5).ok).toBe(true);
    expect(checkUrna38(6, 10).ok).toBe(true);
    expect(checkUrna38(3, 4).ok).toBe(false);
    expect(checkUrna38(0, 0).message).toMatch(/vacía/);
    expect(checkDadoCargado(6).ok).toBe(true);
    expect(checkDadoCargado(4).message).toMatch(/0,9/);
    expect(checkBastoFigura([1], [9, 0, 8, 7]).ok).toBe(true);
    expect(checkBastoFigura([1, 2], [0, 7, 8, 9]).message).toMatch(/bastos/);
    expect(checkIndependientes(6, 6).ok).toBe(true);
    expect(checkIndependientes(3, 8).message).toMatch(/0,3/);
    expect(checkIndependientes(5, 5).message).toMatch(/0,5/);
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
      P91Experimentos: () => ["2", "4", "6"].forEach((n) => tap(`Resultado cara y ${n}`)),
      P92Operaciones: () => {
        tap("Número 1");
        tap("Número 5");
      },
      P93Asignacion: () => {
        tap("Meter una bola roja");
        tap("Meter una bola azul", 3);
      },
      P94Axiomas: () => press("Barra del 6", "ArrowUp", 6),
      P95Union: () => {
        tap("Palo de bastos");
        ["as", "sota", "caballo", "rey"].forEach((c) => tap(`Columna ${c}`));
      },
      P96Condicionada: () => {
        press("Altura de B dentro de A", "ArrowUp", 3);
        press("Altura de B dentro de Aᶜ", "ArrowDown", 2);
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
