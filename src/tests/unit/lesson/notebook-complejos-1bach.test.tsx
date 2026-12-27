import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import {
  bin,
  checkCociente,
  checkConjugadoOpuesto,
  checkCuadradoPolar,
  checkLog,
  checkModuloCuadrante,
  checkRaicesCuadrado,
  checkRaicesCubicas,
  checkRegla,
  mul,
  polar,
} from "@/components/lesson/notebook/bach1/complejos";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["numero-i-complejos", "R08NumeroI"],
  ["complejos-binomica-operaciones", "R09OperacionesBinomica"],
  ["complejos-plano", "R10PlanoComplejo"],
  ["complejos-modulo-argumento", "R11ModuloArgumento"],
  ["complejos-producto-moivre", "R12Moivre"],
  ["complejos-raices", "R13RaicesComplejas"],
  ["logaritmos-definicion", "R14Logaritmos"],
  ["logaritmos-propiedades", "R15PropiedadesLog"],
] as const;
const key = (i: number) => `n1b-${String(8 + i).padStart(2, "0")}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 01 Complejos y logaritmos", () => {
  it("cada lección abre su libreta y los logaritmos de CCSS I abren la misma", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i)));
    expect(notebookTopicForLesson("logaritmos-definicion-ccss1")).toBe("n1b-14");
    expect(notebookTopicForLesson("logaritmos-propiedades-ccss1")).toBe("n1b-15");
  });

  it("aritmética y correcciones", () => {
    expect(mul([2, -1], [1, 2])).toEqual([4, 3]);
    expect(bin([3, -5])).toBe("3 − 5i");
    expect(bin([0, -1])).toBe("−i");
    expect(bin([-2, 0])).toBe("−2");
    expect(polar([2, 60])).toBe("2₆₀°");
    expect(checkRaicesCuadrado([0, 2], [0, -2]).ok).toBe(true);
    expect(checkRaicesCuadrado([0, 2], [0, 2]).message).toMatch(/falta la otra/);
    expect(checkRaicesCuadrado([2, 0], [0, -2]).message).toMatch(/no −4/);
    expect(checkCociente([2, -2]).ok).toBe(true);
    expect(checkCociente([2, 2]).ok).toBe(false);
    expect(checkConjugadoOpuesto([-3, -4], [3, -4]).ok).toBe(true);
    expect(checkConjugadoOpuesto([3, 4], [3, -4]).message).toMatch(/conjugado/);
    expect(checkModuloCuadrante([-3, 4]).ok).toBe(true);
    expect(checkModuloCuadrante([-4, 3]).ok).toBe(true);
    expect(checkModuloCuadrante([3, 4]).message).toMatch(/segundo cuadrante/);
    expect(checkModuloCuadrante([-2, 2]).ok).toBe(false);
    expect(checkCuadradoPolar([4, 120]).ok).toBe(true);
    expect(checkCuadradoPolar([4, 60]).message).toMatch(/doble/);
    expect(
      checkRaicesCubicas([
        [2, 240],
        [2, 0],
        [2, 120],
      ]).ok,
    ).toBe(true);
    expect(
      checkRaicesCubicas([
        [2, 0],
        [2, 90],
        [2, 180],
      ]).message,
    ).toMatch(/120°/);
    expect(checkLog(-2).ok).toBe(true);
    expect(checkLog(2).ok).toBe(false);
    expect(checkRegla(4).ok).toBe(true);
    expect(checkRegla(2).ok).toBe(false);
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
      R08NumeroI: () => {
        press("Solución 1", "ArrowLeft", 1);
        press("Solución 1", "ArrowUp", 1);
        press("Solución 2", "ArrowRight", 1);
        press("Solución 2", "ArrowDown", 3);
      },
      R09OperacionesBinomica: () => {
        press("Punto w", "ArrowRight", 1);
        press("Punto w", "ArrowDown", 2);
      },
      R10PlanoComplejo: () => {
        press("Conjugado", "ArrowLeft", 4);
        press("Conjugado", "ArrowDown", 5);
        press("Opuesto", "ArrowRight", 4);
        press("Opuesto", "ArrowDown", 3);
      },
      R11ModuloArgumento: () => {
        press("Punto z", "ArrowLeft", 4);
        press("Punto z", "ArrowUp", 3);
      },
      R12Moivre: () => {
        press("Punto z²", "ArrowUp", 3);
        press("Punto z²", "ArrowLeft", 8);
      },
      R13RaicesComplejas: () => {
        press("Raíz 1", "ArrowUp", 1);
        press("Raíz 2", "ArrowUp", 1);
        press("Raíz 2", "ArrowLeft", 2);
        press("Raíz 3", "ArrowUp", 1);
        press("Raíz 3", "ArrowLeft", 4);
      },
      R14Logaritmos: () => press("Punto de la curva", "ArrowLeft", 3),
      R15PropiedadesLog: () => press("Regla de arriba", "ArrowRight", 6),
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
