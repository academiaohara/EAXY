import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkCorteRectaPlano, checkCorteRectas, checkHaz, checkParalelaPlano, checkPerpPlano, checkTresPlanos } from "@/components/lesson/notebook/bach2/rp2b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["tres-planos-posicion", "Rp55TresPlanos"],
  ["recta-plano-posicion", "Rp56RectaPlano"],
  ["dos-rectas-posicion", "Rp57DosRectas"],
  ["haces-planos", "Rp58Haces"],
  ["problemas-rectas-planos-1", "Rp59Construir"],
  ["problemas-rectas-planos-2", "Rp60Intersecciones"],
] as const;
const key = (i: number) => `n2b-${55 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach2/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("2.º Bachillerato; 05 Rectas y planos (7 a 12)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-2bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(checkTresPlanos(0, 3).ok).toBe(true);
    expect(checkTresPlanos(0, 1).message).toMatch(/ningún punto/);
    expect(checkTresPlanos(1, 3).message).toMatch(/único punto/);
    expect(checkCorteRectaPlano(1).ok).toBe(true);
    expect(checkCorteRectaPlano(2).message).toMatch(/encima/);
    expect(checkCorteRectas(1, 1).ok).toBe(true);
    expect(checkCorteRectas(1, 0).ok).toBe(false);
    expect(checkHaz(1).ok).toBe(true);
    expect(checkHaz(0).ok).toBe(false);
    expect(checkPerpPlano([-2, 1, -1]).ok).toBe(true);
    expect(checkPerpPlano([0, 0, 0]).ok).toBe(false);
    expect(checkPerpPlano([2, 1, 1]).ok).toBe(false);
    expect(checkParalelaPlano(3).ok).toBe(true);
    expect(checkParalelaPlano(1).message).toMatch(/corta/);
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
      Rp55TresPlanos: () => {
        press("Coeficiente k", "ArrowLeft", 1);
        press("Término d", "ArrowRight", 3);
      },
      Rp56RectaPlano: () => press("Parámetro t", "ArrowRight", 2),
      Rp57DosRectas: () => {
        press("Parámetro t", "ArrowRight", 1);
        press("Parámetro λ", "ArrowRight", 1);
      },
      Rp58Haces: () => press("Parámetro α", "ArrowRight", 3),
      Rp59Construir: () => {
        press("Componente a", "ArrowRight", 1);
        press("Componente b", "ArrowLeft", 2);
        press("Componente c", "ArrowRight", 1);
      },
      Rp60Intersecciones: () => press("Parámetro m", "ArrowRight", 5),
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
