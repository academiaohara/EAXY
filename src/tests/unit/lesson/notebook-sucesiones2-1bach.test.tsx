import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { capital, checkE, checkInteres, checkLimiteB, checkLn, checkN0, eSeq } from "@/components/lesson/notebook/bach1/sucesiones";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["aplicaciones-progresiones", "S36Aplicaciones"],
  ["limite-sucesion", "S37Limite"],
  ["limites-calculo", "S38CalculoLimites"],
  ["numero-e", "S39NumeroE"],
  ["exponencial-logaritmo", "S40ExpLn"],
] as const;
const key = (i: number) => `n1b-${36 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 03 Sucesiones (6 a 10)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i)));
  });

  it("fórmulas y correcciones", () => {
    expect(capital(1000, 10, 3)).toBeCloseTo(1331);
    expect(checkInteres(10).ok).toBe(true);
    expect(checkInteres(4).message).toMatch(/1124,86/);
    expect(checkN0(11).ok).toBe(true);
    expect(checkN0(10).message).toMatch(/se sale/);
    expect(checkN0(15).message).toMatch(/primer/);
    expect(checkLimiteB(2).ok).toBe(true);
    expect(checkLimiteB(3).ok).toBe(false);
    expect(eSeq(500)).toBeCloseTo(2.7156, 3);
    expect(checkE(500).ok).toBe(true);
    expect(checkE(200).ok).toBe(false);
    expect(checkLn(2.7, 1).ok).toBe(true);
    expect(checkLn(1, 0).message).toMatch(/Intercambia/);
    expect(checkLn(3, 3).message).toMatch(/no está/);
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
      S36Aplicaciones: () => press("Tipo de interés", "ArrowRight", 6),
      S37Limite: () => press("Línea n₀", "ArrowRight", 8),
      S38CalculoLimites: () => press("Valor de b", "ArrowLeft", 2),
      S39NumeroE: () => press("Valor de n", "ArrowRight", 6),
      S40ExpLn: () => {
        press("Punto reflejado", "ArrowRight", 17);
        press("Punto reflejado", "ArrowUp", 10);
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
