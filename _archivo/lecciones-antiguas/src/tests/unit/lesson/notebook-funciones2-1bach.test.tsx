import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAbs, checkComposicion, checkInversa, checkMercado, checkSenoAB } from "@/components/lesson/notebook/bach1/fun1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["funciones-trigonometricas", "F73Trigonometricas"],
  ["trozos-valor-absoluto", "F74Trozos"],
  ["oferta-demanda", "F75Mercado"],
  ["operaciones-composicion", "F76Composicion"],
  ["funcion-inversa", "F77Inversa"],
] as const;
const key = (i: number) => `n1b-${73 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 06 Funciones (7 a 11)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkSenoAB(2, 2).ok).toBe(true);
    expect(checkSenoAB(2, 1).message).toMatch(/periodo/);
    expect(checkSenoAB(3, 2).message).toMatch(/amplitud/);
    expect(checkAbs(2, 0, 2).ok).toBe(true);
    expect(checkAbs(2, 0, 1).message).toMatch(/pendiente/);
    expect(checkMercado(14, 4, [4, 6]).ok).toBe(true);
    expect(checkMercado(14, 9, [4, 6]).message).toMatch(/baja 2/);
    expect(checkMercado(14, 4, [3, 5]).ok).toBe(false);
    expect(checkComposicion([-2, 0]).ok).toBe(true);
    expect(checkComposicion([0, 2]).message).toMatch(/g∘f/);
    expect(checkInversa([3, 0], [5, 1]).ok).toBe(true);
    expect(checkInversa([0, 3], [5, 1]).message).toMatch(/no está/);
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
      F73Trigonometricas: () => {
        press("Cresta de la onda", "ArrowUp", 1);
        fireEvent.click(screen.getByRole("button", { name: /^Valor de B/ }));
      },
      F74Trozos: () => {
        press("Vértice", "ArrowRight", 2);
        press("Brazo derecho", "ArrowUp", 1);
      },
      F75Mercado: () => {
        press("Demanda en q = 0", "ArrowUp", 4);
        press("Demanda en q = 5", "ArrowDown", 6);
        press("Equilibrio E", "ArrowRight", 2);
        press("Equilibrio E", "ArrowUp", 4);
      },
      F76Composicion: () => {
        press("Vértice", "ArrowLeft", 4);
        press("Vértice", "ArrowDown", 3);
      },
      F77Inversa: () => {
        press("Punto P", "ArrowRight", 3);
        press("Punto Q", "ArrowRight", 3);
        press("Punto Q", "ArrowDown", 1);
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
