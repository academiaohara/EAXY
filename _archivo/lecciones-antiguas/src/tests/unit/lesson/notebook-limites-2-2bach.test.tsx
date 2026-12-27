import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkBolzano, checkDefinir, checkOrden, checkParametroK, checkSalto, checkUnoInf } from "@/components/lesson/notebook/bach2/lim2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["indeterminacion-uno-infinito", "Lm79UnoInf", false],
  ["otras-indeterminaciones", "Lm80Otras", true],
  ["continuidad-punto", "Lm81Continuidad", true],
  ["discontinuidades", "Lm82Discontinuidades", true],
  ["teoremas-continuas", "Lm83Bolzano", false],
  ["problemas-limites-continuidad", "Lm84Problemas", true],
] as const;
const key = (i: number) => `n2b-${79 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 07 Límites y continuidad (7 a 12)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
    expect(notebookTopicForLesson("limites-laterales-ccss2")).toBe("n1b-79");
    expect(notebookTopicForLesson("asintotas-verticales-horizontales-ccss2")).toBe("n1b-81");
  });

  it("correcciones", () => {
    expect(checkUnoInf(1).ok).toBe(true);
    expect(checkUnoInf(2).ok).toBe(false);
    expect(checkOrden([0, 1, 2]).ok).toBe(true);
    expect(checkOrden([0, 2, 1]).ok).toBe(false);
    expect(checkOrden([0]).message).toMatch(/tres/);
    expect(checkDefinir(5).ok).toBe(true);
    expect(checkDefinir(4).ok).toBe(false);
    expect(checkSalto(3).ok).toBe(true);
    expect(checkSalto(1).message).toMatch(/continua/);
    expect(checkSalto(4).ok).toBe(false);
    expect(checkBolzano(1).ok).toBe(true);
    expect(checkBolzano(0).message).toMatch(/mismo signo/);
    expect(checkParametroK(2).ok).toBe(true);
    expect(checkParametroK(5).ok).toBe(false);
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
    const tap = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
    const solve: Record<string, () => void> = {
      Lm79UnoInf: () => press("Coeficiente a", "ArrowRight", 2),
      Lm80Otras: () => {
        tap("Elegir 2ˣ");
        tap("Borrar el orden");
        tap("Elegir ln x");
        tap("Elegir x³");
        tap("Elegir 2ˣ");
      },
      Lm81Continuidad: () => press("Valor de f(2)", "ArrowUp", 4),
      Lm82Discontinuidades: () => press("Inicio del trozo derecho", "ArrowUp", 2),
      Lm83Bolzano: () => press("Ventana n", "ArrowRight", 3),
      Lm84Problemas: () => press("Final del trozo izquierdo", "ArrowDown", 3),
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
