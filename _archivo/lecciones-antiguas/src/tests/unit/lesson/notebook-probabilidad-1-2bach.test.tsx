import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { AL_MENOS_2, SUM7, checkDeMorgan, checkIndependientes, checkInterseccion, checkMonedas, checkSinReemplazo, checkSuma7 } from "@/components/lesson/notebook/bach2/prob2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["experimentos-sucesos", "Pb110Sucesos", true],
  ["algebra-de-sucesos", "Pb111Algebra", true],
  ["asignacion-probabilidades", "Pb112Laplace", true],
  ["axiomas-kolmogorov", "Pb113Axiomas", true],
  ["condicionada-independencia", "Pb114Condicionada", true],
  ["arboles-tablas", "Pb115Tablas", true],
] as const;
const key = (i: number) => `n2b-${110 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 11 Probabilidad y combinatoria (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkMonedas(AL_MENOS_2).ok).toBe(true);
    expect(checkMonedas(["CXX"]).message).toMatch(/menos de dos caras/);
    expect(checkMonedas(["CCC"]).message).toMatch(/Faltan/);
    expect(checkDeMorgan(["5", "1"]).ok).toBe(true);
    expect(checkDeMorgan(["1", "6"]).ok).toBe(false);
    expect(checkSuma7(SUM7).ok).toBe(true);
    expect(checkSuma7(["1-1"]).message).toMatch(/no suma 7/);
    expect(checkInterseccion(2).ok).toBe(true);
    expect(checkInterseccion(0).message).toMatch(/0,65 ≠ 0,55/);
    expect(checkSinReemplazo(2, 3).ok).toBe(true);
    expect(checkSinReemplazo(3, 3).message).toMatch(/con reemplazamiento/);
    expect(checkIndependientes(30).ok).toBe(true);
    expect(checkIndependientes(40).ok).toBe(false);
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
      Pb110Sucesos: () => ["CCC", "CCX", "CXC", "XCC"].forEach((k) => tap(`Resultado ${k}`)),
      Pb111Algebra: () => {
        tap("Cara 1");
        tap("Cara 5");
      },
      Pb112Laplace: () => [1, 2, 3, 4, 5, 6].forEach((i) => tap(`Dados ${i} y ${7 - i}`)),
      Pb113Axiomas: () => press("Intersección P(A ∩ B)", "ArrowRight", 2),
      Pb114Condicionada: () => {
        press("P(2.ª roja | 1.ª roja)", "ArrowLeft", 1);
        press("P(2.ª roja | 1.ª azul)", "ArrowRight", 1);
      },
      Pb115Tablas: () => press("Chicas con gafas", "ArrowLeft", 3),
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
