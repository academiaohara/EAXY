import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { longDivision } from "@/components/lesson/notebook/bach1/R01RacionalesIrracionales";
import {
  checkCientifica,
  checkDenominador,
  checkDistancia,
  checkEntorno,
  checkInecuacion,
  checkRaiz13,
  checkRedondeo,
  sciParts,
  sup,
} from "@/components/lesson/notebook/bach1/reales";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["racionales-irracionales", "R01RacionalesIrracionales"],
  ["recta-real-densidad", "R02RectaReal"],
  ["valor-absoluto-distancia", "R03ValorAbsoluto"],
  ["desigualdades-inecuaciones", "R04Inecuaciones"],
  ["intervalos-entornos", "R05Entornos"],
  ["aproximaciones-errores", "R06Aproximaciones"],
  ["notacion-cientifica", "R07NotacionCientifica"],
] as const;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const press = (name: string, key: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 01 Números reales", () => {
  it("cada lección abre su libreta y las gemelas de CCSS I abren la misma", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(`n1b-0${i + 1}`));
    for (const [slug, key] of [
      ["recta-real-densidad", "n1b-02"],
      ["valor-absoluto-distancia", "n1b-03"],
      ["intervalos-entornos", "n1b-05"],
      ["aproximaciones-errores", "n1b-06"],
      ["notacion-cientifica", "n1b-07"],
    ]) {
      expect(notebookTopicForLesson(`${slug}-ccss1`)).toBe(key);
    }
  });

  it("correcciones de los retos", () => {
    expect(longDivision(40)).toMatchObject({ digits: [0, 2, 5], exact: true });
    expect(longDivision(12)).toMatchObject({ exact: false, periodStart: 2 });
    expect(checkDenominador([5, 0, 0, 0]).ok).toBe(true);
    expect(checkDenominador([3, 0, 1, 0]).ok).toBe(true);
    expect(checkDenominador([0, 1, 0, 1]).message).toMatch(/entre 30 y 50/);
    expect(checkDenominador([0, 0, 1, 1]).message).toMatch(/periódico/);
    expect(checkRaiz13(3, 2).ok).toBe(true);
    expect(checkRaiz13(2, 2).message).toMatch(/√8/);
    expect(checkDistancia([-1, 5]).ok).toBe(true);
    expect(checkDistancia([5]).ok).toBe(false);
    expect(checkDistancia([-1, 4]).ok).toBe(false);
    expect(checkInecuacion({ a: null, b: -3, ca: false, cb: true }).ok).toBe(true);
    expect(checkInecuacion({ a: -3, b: null, ca: true, cb: false }).message).toMatch(/cambia de sentido/);
    expect(checkInecuacion({ a: null, b: -3, ca: false, cb: false }).message).toMatch(/cerrado/);
    expect(checkEntorno(1, 3).ok).toBe(true);
    expect(checkEntorno(-1, 3).ok).toBe(false);
    expect(checkRedondeo(3.135, 3.145).ok).toBe(true);
    expect(checkRedondeo(3.14, 3.145).message).toMatch(/faltan/);
    expect(sciParts(7)).toEqual({ mantissa: "4,52", exponent: -6 });
    expect(sciParts(1)).toEqual({ mantissa: "0,00000452", exponent: 0 });
    expect(sup(-6)).toBe("⁻⁶");
    expect(checkCientifica(7).ok).toBe(true);
    expect(checkCientifica(8).message).toMatch(/10 o más/);
  });

  it("todas las hojas se dibujan y los retos empiezan sin resolver ni casillas", async () => {
    for (const [i, [, file]] of LESSONS.entries()) {
      const id = `n1b-0${i + 1}`;
      const Lesson = await load(file);
      for (const page of [0, 1, 2, 3]) {
        openAt(id, page);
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
      R01RacionalesIrracionales: () => {
        tap("Quitar un factor 3");
        tap("Quitar un factor 7");
        for (let k = 0; k < 5; k++) tap("Añadir factor 2");
      },
      R02RectaReal: () => {
        press("Vértice del triángulo", "ArrowRight", 2);
        press("Vértice del triángulo", "ArrowUp", 1);
      },
      R03ValorAbsoluto: () => {
        tap("Número −1");
        tap("Número 5");
      },
      R04Inecuaciones: () => {
        press("Extremo izquierdo", "ArrowLeft", 13);
        press("Extremo derecho", "ArrowLeft", 10);
      },
      R05Entornos: () => {
        press("Centro del entorno", "ArrowRight", 1);
        press("Extremo del radio", "ArrowRight", 2);
      },
      R06Aproximaciones: () => {
        press("Extremo izquierdo de la franja", "ArrowRight", 3);
        press("Extremo derecho de la franja", "ArrowLeft", 3);
      },
      R07NotacionCientifica: () => press("Coma decimal", "ArrowRight", 6),
    };
    for (const [i, [, file]] of LESSONS.entries()) {
      openAt(`n1b-0${i + 1}`, 3);
      const Lesson = await load(file);
      render(<Lesson />);
      solve[file]();
      comprobar();
      expect(correct(), file).toBe("true");
      cleanup();
    }
  }, 60_000);
});
