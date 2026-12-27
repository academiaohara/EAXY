import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkCaras, checkChebychev, checkDensidadCola, checkForma, checkJusto, checkParametros } from "@/components/lesson/notebook/bach2/dist2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["variable-aleatoria-discreta", "Ds124Discreta", false],
  ["media-varianza", "Ds125Media", false],
  ["distribucion-binomial", "Ds126Binomial", false],
  ["parametros-binomial", "Ds127Parametros", false],
  ["desigualdad-chebychev", "Ds128Chebychev", false],
  ["variables-continuas-densidad", "Ds129Densidad", false],
] as const;
const key = (i: number) => `n2b-${124 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 12 Distribuciones de probabilidad (1 a 6)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug, , twin], i) => {
      expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i));
      if (twin) expect(notebookTopicForLesson(`${slug}-ccss2`)).toBe(key(i));
    });
  });

  it("correcciones", () => {
    expect(checkCaras([1, 3, 3, 1]).ok).toBe(true);
    expect(checkCaras([2, 2, 2, 2]).message).toMatch(/no son las de 3 monedas/);
    expect(checkCaras([1, 1, 1, 1]).message).toMatch(/4\/8/);
    expect(checkJusto(6).ok).toBe(true);
    expect(checkJusto(2).message).toMatch(/gana el jugador/);
    expect(checkForma(6, 3).ok).toBe(true);
    expect(checkForma(5, 3).ok).toBe(false);
    expect(checkParametros(50, 1).ok).toBe(true);
    expect(checkParametros(20, 3).ok).toBe(false);
    expect(checkChebychev(3).ok).toBe(true);
    expect(checkChebychev(2).message).toMatch(/0,75 < 8\/9/);
    expect(checkChebychev(4).message).toMatch(/más estrecho/);
    expect(checkDensidadCola(5).ok).toBe(true);
    expect(checkDensidadCola(8).message).toMatch(/0,64/);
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
      Ds124Discreta: () => {
        press("Barra de X = 0", "ArrowDown", 1);
        press("Barra de X = 1", "ArrowUp", 1);
        press("Barra de X = 2", "ArrowUp", 1);
        press("Barra de X = 3", "ArrowDown", 1);
      },
      Ds125Media: () => press("Precio de jugar", "ArrowRight", 4),
      Ds126Binomial: () => {
        press("Número de pruebas n", "ArrowRight", 2);
        press("Probabilidad de éxito p", "ArrowLeft", 2);
      },
      Ds127Parametros: () => {
        press("Número de pruebas n", "ArrowRight", 30);
        press("Probabilidad de éxito p", "ArrowLeft", 2);
      },
      Ds128Chebychev: () => press("Número de desviaciones k", "ArrowRight", 2),
      Ds129Densidad: () => press("Límite a", "ArrowLeft", 3),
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
