import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkCortes, checkCuadratica, checkEscalera, checkExponencial, checkInterpola, checkRacional, checkRadical } from "@/components/lesson/notebook/bach1/ccss1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["ecuaciones-racionales", "Q122Racionales"],
  ["ecuaciones-radicales", "Q123Radicales"],
  ["ecuaciones-exponenciales-logaritmicas", "Q124Exponenciales"],
  ["sistemas-no-lineales-grafica", "Q125Sistemas"],
  ["parte-entera", "Q126ParteEntera"],
  ["interpolacion-extrapolacion", "Q127Interpolacion"],
  ["regresion-cuadratica-determinacion", "Q128Cuadratica"],
] as const;
const key = (i: number) => `n1b-${122 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("CCSS I · lecciones sueltas (Álgebra, Funciones, Estadística)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(checkRacional(-4).ok).toBe(true);
    expect(checkRacional(1).message).toMatch(/denominador/);
    expect(checkRadical(3).ok).toBe(true);
    expect(checkRadical(-2).message).toMatch(/falsa/);
    expect(checkExponencial(2).ok).toBe(true);
    expect(checkExponencial(1).message).toMatch(/10/);
    expect(checkCortes([2, -1]).ok).toBe(true);
    expect(checkCortes([2, 2]).message).toMatch(/otro/);
    expect(checkCortes([0, 2]).message).toMatch(/x = 0/);
    expect(checkEscalera([-2, -1, 0, 1, 2]).ok).toBe(true);
    expect(checkEscalera([-1, -1, 0, 1, 2]).message).toMatch(/\[−2, −1\)/);
    expect(checkInterpola(2, 8).ok).toBe(true);
    expect(checkInterpola(3, 9).message).toMatch(/no pasa/);
    expect(checkCuadratica(3, 1).ok).toBe(true);
    expect(checkCuadratica(2, 1).ok).toBe(false);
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
      Q122Racionales: () => press("Recta vertical", "ArrowLeft", 6),
      Q123Radicales: () => press("Recta vertical", "ArrowRight", 3),
      Q124Exponenciales: () => press("Recta vertical", "ArrowRight", 2),
      Q125Sistemas: () => {
        press("Punto 1", "ArrowRight", 2);
        press("Punto 2", "ArrowLeft", 1);
      },
      Q126ParteEntera: () => [-2, -1, 0, 1, 2].forEach((v, i) => press(`Escalón [${i - 2}, ${i - 1})`, v < 0 ? "ArrowDown" : "ArrowUp", Math.abs(v))),
      Q127Interpolacion: () => {
        press("Recta en x = 0", "ArrowDown", 4);
        press("Recta en x = 6", "ArrowUp", 2);
      },
      Q128Cuadratica: () => {
        press("Eje del vértice", "ArrowRight", 2);
        press("Altura del vértice", "ArrowDown", 3);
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
