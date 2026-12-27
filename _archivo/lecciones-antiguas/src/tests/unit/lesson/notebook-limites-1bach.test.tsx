import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkHueco, checkInfinito, checkLateral, checkLaterales, checkOblicua, checkPropiedades, checkTresAsintotas } from "@/components/lesson/notebook/bach1/limites";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["idea-limite-funcion", "L78Idea"],
  ["limites-laterales", "L79Laterales"],
  ["limites-infinitos", "L80Infinitos"],
  ["asintotas-verticales-horizontales", "L81Asintotas"],
  ["asintotas-oblicuas", "L82Oblicuas"],
  ["propiedades-limites-infinito", "L83Propiedades"],
  ["calculo-sustitucion-laterales", "L84Sustitucion"],
] as const;
const key = (i: number) => `n1b-${78 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 07 Límites (1 a 7)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => {
      expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i));
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkHueco(4).ok).toBe(true);
    expect(checkHueco(0).ok).toBe(false);
    expect(checkLateral(0).ok).toBe(true);
    expect(checkLateral(2).message).toMatch(/derecha 5/);
    expect(checkInfinito(2, 2, 1).ok).toBe(true);
    expect(checkInfinito(2, 1, 1).message).toMatch(/exponente 1/);
    expect(checkInfinito(2, 2, -1).message).toMatch(/−∞/);
    expect(checkTresAsintotas([1, -1], 1).ok).toBe(true);
    expect(checkTresAsintotas([-1, 1], 0).message).toMatch(/1\/1/);
    expect(checkOblicua(-1, 3).ok).toBe(true);
    expect(checkOblicua(0, 4).message).toMatch(/ordenada/);
    expect(checkPropiedades(2, -3).ok).toBe(true);
    expect(checkPropiedades(2, 3).ok).toBe(false);
    expect(checkLaterales(false, true).ok).toBe(true);
    expect(checkLaterales(true, true).message).toMatch(/izquierda/);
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
    const tapRe = (re: RegExp) => fireEvent.click(screen.getByRole("button", { name: re }));
    const solve: Record<string, () => void> = {
      L78Idea: () => press("Línea del límite", "ArrowUp", 4),
      L79Laterales: () => press("Inicio del trozo derecho", "ArrowDown", 2),
      L80Infinitos: () => {
        press("Posición de la asíntota", "ArrowRight", 2);
        tapRe(/^Exponente/);
        tapRe(/^Signo/);
      },
      L81Asintotas: () => {
        press("Asíntota vertical 1", "ArrowRight", 2);
        press("Asíntota vertical 2", "ArrowLeft", 2);
        press("Asíntota horizontal", "ArrowUp", 3);
      },
      L82Oblicuas: () => {
        press("Recta en x = 0", "ArrowDown", 1);
        press("Recta en x = 2", "ArrowUp", 3);
      },
      L83Propiedades: () => {
        press("Límite de f + g", "ArrowUp", 2);
        press("Límite de f · g", "ArrowDown", 3);
      },
      L84Sustitucion: () => {
        tapRe(/^Lado izquierda/);
        tapRe(/^Lado derecha/);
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
