import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { notebookKey } from "@/components/lesson/notebook/state";
import { checkAsintota, checkCentro, checkCircunferencia, checkFocosElipse, checkMediatriz, checkParabola } from "@/components/lesson/notebook/bach1/geo1b";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

const openAt = (id: string, page: number) =>
  localStorage.setItem(notebookKey(`reading:${id}`), JSON.stringify({ page, visited: [page] }));

const LESSONS = [
  ["mediatriz-bisectriz", "G61Mediatriz"],
  ["circunferencia", "G62Circunferencia"],
  ["elipse", "G63Elipse"],
  ["hiperbola", "G64Hiperbola"],
  ["parabola", "G65Parabola"],
  ["conicas-generales", "G66Trasladadas"],
] as const;
const key = (i: number) => `n1b-${61 + i}`;

const load = async (file: string) =>
  (await import(`@/components/lesson/notebook/bach1/${file}.tsx`)).default as ComponentType;

const press = (name: string, k: string, times: number) => {
  const el = screen.getByRole("button", { name });
  for (let i = 0; i < times; i++) fireEvent.keyDown(el, { key: k });
};
const comprobar = () => fireEvent.click(screen.getByRole("button", { name: "Comprobar construcción" }));
const correct = () => screen.getByRole("status").getAttribute("data-correct");

describe("1.º Bachillerato; 05 Geometría (8 a 13)", () => {
  it("cada lección abre su libreta", () => {
    LESSONS.forEach(([slug], i) => expect(notebookTopicForLesson(`${slug}-1bach`)).toBe(key(i)));
  });

  it("correcciones", () => {
    expect(checkMediatriz([1, 1], [-2, -2]).ok).toBe(true);
    expect(checkMediatriz([1, 1], [1, 1]).message).toMatch(/coinciden/);
    expect(checkMediatriz([2, -1], [0, 0]).message).toMatch(/no equidista/);
    expect(checkCircunferencia([2, -1], 3).ok).toBe(true);
    expect(checkCircunferencia([2, -1], 2).message).toMatch(/radio/);
    expect(checkFocosElipse([-4, 0], [4, 0]).ok).toBe(true);
    expect(checkFocosElipse([5, 0], [-5, 0]).ok).toBe(false);
    expect(checkAsintota([-3, 4]).ok).toBe(true);
    expect(checkAsintota([4, 3]).ok).toBe(false);
    expect(checkParabola([2, 0], -2).ok).toBe(true);
    expect(checkParabola([2, 0], -1).message).toMatch(/directriz/);
    expect(checkCentro([-1, 1]).ok).toBe(true);
    expect(checkCentro([1, -1]).message).toMatch(/signos/);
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
      G61Mediatriz: () => {
        press("Punto P", "ArrowLeft", 1);
        press("Punto P", "ArrowUp", 2);
        press("Punto Q", "ArrowDown", 2);
      },
      G62Circunferencia: () => {
        press("Centro", "ArrowRight", 2);
        press("Centro", "ArrowDown", 1);
        press("Extremo del radio", "ArrowUp", 2);
      },
      G63Elipse: () => {
        press("Foco 1", "ArrowRight", 3);
        press("Foco 1", "ArrowDown", 1);
        press("Foco 2", "ArrowLeft", 3);
        press("Foco 2", "ArrowDown", 1);
      },
      G64Hiperbola: () => {
        press("Punto P", "ArrowRight", 1);
        press("Punto P", "ArrowUp", 3);
      },
      G65Parabola: () => {
        press("Foco", "ArrowRight", 1);
        press("Foco", "ArrowDown", 1);
        press("Directriz", "ArrowLeft", 1);
      },
      G66Trasladadas: () => {
        press("Centro", "ArrowLeft", 2);
        press("Centro", "ArrowUp", 2);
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
