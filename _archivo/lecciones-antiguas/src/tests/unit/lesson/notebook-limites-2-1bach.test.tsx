import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkCeroCero, checkContinua, checkEvitable, checkGrados, checkRestaInfinitos, checkUnoInfinito } from "@/components/lesson/notebook/bach1/limites";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["indeterminacion-inf-menos-inf", "L85RestaInfinitos"],
  ["indeterminacion-cero-cero", "L86CeroCero"],
  ["indeterminacion-inf-inf", "L87Grados"],
  ["indeterminacion-uno-infinito", "L88UnoInfinito"],
  ["continuidad-punto", "L89Continuidad"],
  ["tipos-discontinuidad", "L90Discontinuidad"],
] as const;
const key = (i: number) => `n1b-${85 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const tap = (re: RegExp, times = 1) => {
  for (let i = 0; i < times; i++) fireEvent.click(screen.getByRole("button", { name: re }));
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 07 Límites (8 a 13)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkRestaInfinitos(2).ok).toBe(true);
    expect(checkRestaInfinitos(0).ok).toBe(false);
    expect(checkCeroCero(2, 5).ok).toBe(true);
    expect(checkCeroCero(-3, 5).message).toMatch(/no se anulan a la vez/);
    expect(checkCeroCero(2, 4).message).toMatch(/altura/);
    expect(checkGrados(2, 3).ok).toBe(true);
    expect(checkGrados(3, 3).message).toMatch(/\+∞/);
    expect(checkGrados(1, 3).message).toMatch(/es 0/);
    expect(checkGrados(2, 1).message).toMatch(/1\/1/);
    expect(checkUnoInfinito(-2).ok).toBe(true);
    expect(checkUnoInfinito(0).message).toMatch(/no vale 1/);
    expect(checkContinua(2, 2).ok).toBe(true);
    expect(checkContinua(3, 2).message).toMatch(/derecha 3/);
    expect(checkContinua(2, 0).message).toMatch(/tercera condición/);
    expect(checkEvitable(1).ok).toBe(true);
    expect(checkEvitable(4).ok).toBe(false);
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
      L85RestaInfinitos: () => press("Línea del límite", "ArrowUp", 2),
      L86CeroCero: () => {
        press("Posición del hueco", "ArrowRight", 2);
        press("Altura del hueco", "ArrowUp", 5);
      },
      L87Grados: () => {
        tap(/^Grado del numerador/, 2);
        tap(/^Coeficiente principal/, 2);
      },
      L88UnoInfinito: () => tap(/^Bajar el exponente/, 2),
      L89Continuidad: () => {
        press("Trozo derecho", "ArrowDown", 2);
        press("Valor f(2)", "ArrowUp", 3);
      },
      L90Discontinuidad: () => press("Valor f(−2)", "ArrowDown", 3),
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
