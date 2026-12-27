import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAsintotaH, checkConjugado, checkDelta, checkHueco2, checkInfinitoDosLados, checkProducto } from "@/components/lesson/notebook/bach2/lim2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["limite-definicion", "Lm73Definicion"],
  ["limites-operaciones", "Lm74Operaciones"],
  ["limites-infinitos-punto", "Lm75Infinitos"],
  ["limites-infinito", "Lm76Infinito"],
  ["indeterminacion-cero-cero", "Lm77CeroCero"],
  ["indeterminacion-infinito", "Lm78InfInf"],
] as const;
const key = (i: number) => `n2b-${73 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 07 Límites y continuidad (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkDelta(5).ok).toBe(true);
    expect(checkDelta(3).message).toMatch(/no es el mayor/);
    expect(checkDelta(7).ok).toBe(false);
    expect(checkProducto(6).ok).toBe(true);
    expect(checkProducto(5).ok).toBe(false);
    expect(checkInfinitoDosLados(2, 2).ok).toBe(true);
    expect(checkInfinitoDosLados(2, 1).ok).toBe(false);
    expect(checkInfinitoDosLados(-1, 2).message).toMatch(/−∞/);
    expect(checkAsintotaH(2, -2).ok).toBe(true);
    expect(checkAsintotaH(1, -2).ok).toBe(false);
    expect(checkAsintotaH(2, 1).message).toMatch(/no −2/);
    expect(checkHueco2(2, 3).ok).toBe(true);
    expect(checkHueco2(1, 3).ok).toBe(false);
    expect(checkHueco2(2, 4).ok).toBe(false);
    expect(checkConjugado(4).ok).toBe(true);
    expect(checkConjugado(2).ok).toBe(false);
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
      Lm73Definicion: () => press("Anchura δ", "ArrowLeft", 4),
      Lm74Operaciones: () => press("Límite del producto", "ArrowUp", 6),
      Lm75Infinitos: () => {
        press("Numerador c", "ArrowRight", 3);
        press("Exponente n", "ArrowRight", 1);
      },
      Lm76Infinito: () => {
        press("Grado p", "ArrowRight", 1);
        press("Coeficiente a", "ArrowLeft", 4);
      },
      Lm77CeroCero: () => {
        press("Hueco", "ArrowRight", 4);
        press("Hueco", "ArrowUp", 3);
      },
      Lm78InfInf: () => press("Coeficiente b", "ArrowRight", 6),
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
